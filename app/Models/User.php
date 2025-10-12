<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use App\Data\UserData;
use Carbon\Carbon;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Cashier\Billable;
use Stripe\Subscription;

class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use Billable, HasFactory, HasUuids, Notifiable;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'email',
        'workos_id',
        'avatar',
        'preferences',
        'builder',
        'uuid',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'workos_id',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'preferences' => 'array',
        ];
    }

    /**
     * Get the recipes for the user.
     */
    public function recipes(): BelongsToMany
    {
        return $this->belongsToMany(Recipe::class, 'user_recipe')
            ->using(UserRecipe::class)
            ->withPivot('saved', 'unlocked', 'expiration')
            ->withTimestamps();
    }

    public function recipesV2(): HasMany
    {
        return $this->hasMany(RecipeV2::class);
    }

    /**
     * Get the columns that should receive a unique identifier.
     *
     * @return array<int, string>
     */
    public function uniqueIds(): array
    {
        return ['uuid'];
    }

    public function currentPlan(): ?Subscription
    {
        $activeSubscription = $this->subscriptions()->active()->first();
        if (!$activeSubscription) {
            return null;
        }
        return $activeSubscription->asStripeSubscription();
    }

    public function currentPlanCredits(): int
    {
        $stripeSubscription = $this->currentPlan();
        if (!$stripeSubscription) {
            return 0;
        }
        return $stripeSubscription->items->data[0]->plan->metadata['credits'];
    }

    public function currentCycle(): array
    {
        $stripeSubscription = $this->currentPlan();

        if (!$stripeSubscription) {
            return [
                'cycle_start' => null,
                'cycle_end'   => null,
            ];
        }

        $cycleStart = Carbon::createFromTimestamp($stripeSubscription->current_period_start);
        $cycleEnd   = Carbon::createFromTimestamp($stripeSubscription->current_period_end);

        return [
            'cycle_start' => $cycleStart->toDateString(),
            'cycle_end'   => $cycleEnd->toDateString(),
        ];
    }

    public function generationsThisCycle(): int
    {
        if (!$this->currentCycle()['cycle_start'] || !$this->currentCycle()['cycle_end']) {
            return 0;
        }
        return $this->recipesV2()
            ->where('created_at', '>=', $this->currentCycle()['cycle_start'])
            ->where('created_at', '<=', $this->currentCycle()['cycle_end'])
            ->count();
    }

    public function currentPrice(): ?string
    {
        $stripeSubscription = $this->currentPlan();
        if (!$stripeSubscription) {
            return null;
        }
        return $stripeSubscription->items->data[0]->plan->id;
    }
}
