import PolicyPage from "@/components/storefront/PolicyPage";

export const metadata = {
  title: "Return policy",
  description: "Nyvor return wording. No refund promises are made yet.",
};

export default function Page() {
  return <PolicyPage title="Return policy" field="returnPolicy" />;
}
