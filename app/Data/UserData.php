<?php

namespace App\Data;

use App\Models\User;
use Carbon\Carbon;
use Spatie\LaravelData\Data;
use Spatie\TypeScriptTransformer\Attributes\TypeScript;

#[TypeScript]
class UserData extends Data
{
    public function __construct(
        public int $id,
        public string $name,
        public string $email,
        public ?string $avatar,
        public int $credits,
        public ?Carbon $email_verified_at,
        public ?PreferencesData $preferences,
        public ?array $builder,
    ) {}

    /**
     * Create UserData from User model.
     */
    public static function fromModel(User $user): self
    {
        return new self(
            id: $user->id,
            name: $user->name,
            email: $user->email,
            avatar: $user->avatar,
            credits: $user->credits,
            email_verified_at: $user->email_verified_at,
            preferences: PreferencesData::fromArray($user->preferences),
            builder: $user->builder,
        );
    }
}
