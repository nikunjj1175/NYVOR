import PolicyPage from "@/components/storefront/PolicyPage";

export const metadata = {
  title: "Shipping policy",
  description: "Nyvor shipping wording. No delivery promises are made yet.",
};

export default function Page() {
  return <PolicyPage title="Shipping policy" field="shippingPolicy" />;
}
