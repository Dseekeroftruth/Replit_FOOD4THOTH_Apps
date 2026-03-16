import { useState } from "react";

interface DonationTier {
  emoji: string;
  label: string;
  amount: number;
  display: string;
}

const TIERS: { category: string; emoji: string; items: DonationTier[] }[] = [
  {
    category: "Basic donations",
    emoji: "👍",
    items: [
      { emoji: "☕", label: "1 Good Coffee", amount: 4.99, display: "$4.99" },
      { emoji: "🥗", label: "1 Good Lunch", amount: 14.99, display: "$14.99" },
    ],
  },
  {
    category: "VIP Donor",
    emoji: "👤",
    items: [
      { emoji: "🐕", label: "1 Toy for my Dog", amount: 19.99, display: "$19.99" },
    ],
  },
  {
    category: "Family VIP Donor",
    emoji: "👨‍👩‍👧‍👦",
    items: [
      { emoji: "🍲", label: "1 Healthy Family Meal", amount: 49.99, display: "$49.99" },
      { emoji: "🎵", label: "1 Musical Toy", amount: 59.99, display: "$59.99" },
      { emoji: "❤️", label: "I Understand the Real App Value", amount: 99.99, display: "$99.99" },
    ],
  },
];

type PaymentStatus = "idle" | "processing" | "success" | "unavailable" | "error";

interface Props {
  onClose: () => void;
}

export default function DonationModal({ onClose }: Props) {
  const [selected, setSelected] = useState<DonationTier | null>(null);
  const [status, setStatus] = useState<PaymentStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  async function handleDonate(tier: DonationTier) {
    setSelected(tier);
    setStatus("processing");
    setStatusMessage("");

    // Check if Web Payment Request API is available
    if (typeof window.PaymentRequest === "undefined") {
      setStatus("unavailable");
      setStatusMessage(
        "Native Apple Pay / Google Pay requires a deployed app with merchant verification. " +
        "To enable live payments, deploy the app and configure your Apple Pay merchant ID or Google Pay merchant account."
      );
      return;
    }

    // Apple Pay method
    const applePayMethod: PaymentMethodData = {
      supportedMethods: "https://apple.com/apple-pay",
      data: {
        version: 3,
        merchantIdentifier: "merchant.com.yourapp.arpsynth", // Replace with your Apple Merchant ID
        merchantCapabilities: ["supports3DS"],
        supportedNetworks: ["visa", "masterCard", "amex", "discover"],
        countryCode: "US",
      },
    };

    // Google Pay method
    const googlePayMethod: PaymentMethodData = {
      supportedMethods: "https://google.com/pay",
      data: {
        apiVersion: 2,
        apiVersionMinor: 0,
        allowedPaymentMethods: [
          {
            type: "CARD",
            parameters: {
              allowedAuthMethods: ["PAN_ONLY", "CRYPTOGRAM_3DS"],
              allowedCardNetworks: ["AMEX", "DISCOVER", "MASTERCARD", "VISA"],
            },
            tokenizationSpecification: {
              type: "PAYMENT_GATEWAY",
              parameters: {
                gateway: "example", // Replace with your payment gateway
                gatewayMerchantId: "your-merchant-id", // Replace with your merchant ID
              },
            },
          },
        ],
        merchantInfo: {
          merchantId: "your-merchant-id", // Replace with Google Pay merchant ID
          merchantName: "Arp Synth Sequencer",
        },
        transactionInfo: {
          countryCode: "US",
          currencyCode: "USD",
        },
      },
    };

    const details: PaymentDetailsInit = {
      total: {
        label: tier.label,
        amount: { currency: "USD", value: tier.amount.toFixed(2) },
      },
      displayItems: [
        {
          label: "Donation — " + tier.label,
          amount: { currency: "USD", value: tier.amount.toFixed(2) },
        },
      ],
    };

    try {
      const request = new PaymentRequest(
        [applePayMethod, googlePayMethod],
        details,
        { requestPayerName: false, requestPayerEmail: false }
      );

      const canMakePayment = await request.canMakePayment();
      if (!canMakePayment) {
        setStatus("unavailable");
        setStatusMessage(
          "Apple Pay or Google Pay is not available on this device/browser. " +
          "Make sure you're on Safari (iOS/macOS) for Apple Pay or Chrome with a saved card for Google Pay."
        );
        return;
      }

      const response = await request.show();
      await response.complete("success");
      setStatus("success");
      setStatusMessage(`Thank you for your generous donation of ${tier.display}! 🙏`);
    } catch (err: unknown) {
      if (err instanceof Error && err.name === "AbortError") {
        setStatus("idle");
        setStatusMessage("");
      } else {
        setStatus("error");
        setStatusMessage(
          "Payment could not be processed. This app must be deployed with a verified merchant account to accept live payments."
        );
      }
    }
  }

  function handleRestore() {
    alert(
      "Purchase restoration is handled by Apple or Google when payments are active. " +
      "Once your merchant account is configured, past donations can be looked up by order ID."
    );
  }

  return (
    <div className="donation-backdrop" onClick={onClose}>
      <div className="donation-sheet" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="donation-header">
          <button className="donation-close" onClick={onClose}>✕</button>
          <div>
            <h2 className="donation-title">Donations</h2>
            <p className="donation-subtitle">Support the project</p>
          </div>
        </div>

        {/* Status message */}
        {statusMessage && (
          <div className={`donation-status ${status === "success" ? "donation-status--success" : "donation-status--warn"}`}>
            {statusMessage}
          </div>
        )}

        {/* Tiers */}
        <div className="donation-tiers">
          {TIERS.map((group) => (
            <div key={group.category} className="donation-group">
              <div className="donation-category">
                <span className="donation-cat-emoji">{group.emoji}</span>
                <span className="donation-cat-label">{group.category}</span>
              </div>
              <div className="donation-items">
                {group.items.map((tier) => {
                  const isSelected = selected?.label === tier.label;
                  const isProcessing = isSelected && status === "processing";
                  return (
                    <button
                      key={tier.label}
                      className={`donation-item ${isSelected ? "donation-item--selected" : ""}`}
                      onClick={() => handleDonate(tier)}
                      disabled={status === "processing"}
                    >
                      <span className="donation-item-emoji">{tier.emoji}</span>
                      <span className="donation-item-label">{tier.label}</span>
                      <span className="donation-item-price">
                        {isProcessing ? "⏳" : tier.display}
                      </span>
                      <span className={`donation-radio ${isSelected && status === "success" ? "donation-radio--checked" : ""}`} />
                    </button>
                  );
                })}
              </div>
              {group.category === "Basic donations" && (
                <p className="donation-group-note">
                  Note: Donating the 2 basic donations entitles you to VIP donor status. Thank you for supporting Arp Synth Seq!
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Rating */}
        <div className="donation-rating">
          <span className="donation-trophy">🏆</span>
          <span className="donation-score">4.9</span>
          <span className="donation-score-max">/5</span>
          <p className="donation-rating-sub">Join other happy supporters</p>
          <div className="donation-stars">★★★★★</div>
        </div>

        {/* Restore */}
        <button className="donation-restore" onClick={handleRestore}>
          Restore previous donations
        </button>

        {/* Pay badges */}
        <div className="donation-pay-badges">
          <span className="pay-badge pay-badge--apple">🍎 Apple Pay</span>
          <span className="pay-badge pay-badge--google">G Google Pay</span>
        </div>
      </div>
    </div>
  );
}
