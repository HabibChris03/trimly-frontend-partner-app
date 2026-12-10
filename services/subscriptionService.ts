import { apiRequest } from "./api";

export interface SubscriptionBundle {
  id: string;
  label: string;
  credits: number;
  price_xaf: number;
}

export interface PartnerSubscriptionStatus {
  credits_available: number;
  credits_reserved: number;
  credits_free: number;
  credits_used_total: number;
  in_grace_period: boolean;
  grace_days_left: number;
  trial_ends_at: string | null;
  can_receive_bookings: boolean;
  credibility_score: number;
  no_show_strikes: number;
  payout_provider: "mtn" | "orange";
  payout_phone: string | null;
  bundles: SubscriptionBundle[];
  gateway_readiness?: {
    mtn_momo_configured: boolean;
    orange_money_configured: boolean;
  };
}

export const subscriptionService = {
  async getStatus(): Promise<PartnerSubscriptionStatus> {
    return apiRequest<PartnerSubscriptionStatus>("/api/v1/subscriptions/status", {
      method: "GET",
    });
  },

  async updatePayoutProvider(payout_provider: "mtn" | "orange", payout_phone?: string) {
    return apiRequest<{ status: string; payout_provider: string; payout_phone: string }>(
      "/api/v1/subscriptions/payout-provider",
      {
        method: "PUT",
        body: { payout_provider, payout_phone },
      }
    );
  },

  async purchaseBundle(bundle_id: string, provider: "mtn" | "orange", payer_phone: string) {
    return apiRequest<{
      status: string;
      reference_id: string;
      credits: number;
      amount_xaf: number;
      message?: string;
    }>("/api/v1/subscriptions/purchase", {
      method: "POST",
      body: { bundle_id, provider, payer_phone },
    });
  },
};
