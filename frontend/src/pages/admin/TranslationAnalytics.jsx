import PageHeader from "../../components/common/PageHeader";
import Chart from "../../components/Chart";

const langData = [
  { name: "English", value: 58 },
  { name: "Hindi (हिन्दी)", value: 29 },
  { name: "Tamil (தமிழ்)", value: 13 },
];

export default function TranslationAnalytics() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Accessibility" title="Translation Analytics" description="Language adoption across citizen and provider portals." />
      <Chart title="Platform Usage Share by Language (%)" data={langData} type="bar" color="#0d9488" height={300} />
    </div>
  );
}
