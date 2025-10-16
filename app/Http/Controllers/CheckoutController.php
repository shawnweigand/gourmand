<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class CheckoutController extends Controller
{
    /**
     * Checkout
     */
    public function checkout(Request $request)
    {
        $stripeProductId = $request->stripeProductId;
        $stripePriceId   = $request->stripePriceId;

        $checkoutSession = $request->user()
            ->newSubscription($stripeProductId, $stripePriceId)
            // ->trialDays(5)
            // ->allowPromotionCodes()
            ->checkout([
                'success_url' => route('checkout-success'),
                'cancel_url' => route('checkout-cancel'),
            ]);

        // Use Inertia's external redirect to avoid CORS issues with Stripe
        return Inertia::location($checkoutSession->url);
    }

    /**
     * Swap Subscription
     */
    public function swap(Request $request)
    {
        $stripeProductId = $request->stripeProductId;
        $stripePriceId   = $request->stripePriceId;

        $request->user()->subscription($stripeProductId)->swap($stripePriceId);

        return redirect()->route('kitchen')->with('message', 'Subscription swapped successfully');
    }

    /**
     * Success
     */
    public function success()
    {
        return Inertia::render('checkout/success');
    }

    /**
     * Cancel
     */
    public function cancel()
    {
        return redirect()->route('plans');
    }

    /**
     * Cancel Subscription
     */
    public function cancelSubscription(Request $request)
    {
        $request->validate([
            'stripeProductId' => 'required|string',
            'stripePriceId' => 'required|string',
        ]);

        $request->user()->subscription($request->stripeProductId)->cancel();

        return redirect()->route('kitchen')->with('message', 'Subscription cancelled successfully');
    }
}
