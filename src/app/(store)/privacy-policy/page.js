import PolicyPage from "@/components/storefront/PolicyPage";

export const metadata = {
  title: "Privacy policy",
  description: "Nyvor privacy wording. Final text will be supplied by the owner.",
};

export default function Page() {
  return <PolicyPage title="Privacy policy" field="privacyPolicy" />;
}
