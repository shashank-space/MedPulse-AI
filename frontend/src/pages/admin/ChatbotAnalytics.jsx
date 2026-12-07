import { MessageCircle, Sparkles, ThumbsUp } from "lucide-react";
import PageHeader from "../../components/common/PageHeader";
import StatCard from "../../components/StatCard";
import Chart from "../../components/Chart";

const queryData = [
  { name: "Medicine Info", value: 840 },
  { name: "Symptoms", value: 520 },
  { name: "Pharmacy Help", value: 360 },
  { name: "Reminders", value: 220 },
];

export default function ChatbotAnalytics() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="AI Assistant Telemetry" title="Chatbot Analytics" description="Monitor citizen health assistant usage, topics, and resolution satisfaction." />
      <div className="grid gap-5 sm:grid-cols-3">
        <StatCard title="Total Conversations" value="1,940" change="+24% this month" icon={MessageCircle} color="teal" />
        <StatCard title="Helpful Rating" value="96.2%" change="Citizen feedback" icon={ThumbsUp} color="green" />
        <StatCard title="Avg. Response" value="0.9 s" subtitle="Intent classification" icon={Sparkles} color="purple" />
      </div>
      <Chart title="Conversations by Topic" data={queryData} type="bar" color="#0d9488" />
    </div>
  );
}
