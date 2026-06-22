import StatsOverview from '../components/dashboard/StatsOverview'
import SkillProgressCard from '../components/dashboard/SkillProgressCard'
import WeeklyPlan from '../components/dashboard/WeeklyPlan'
import DailyChecklist from '../components/dashboard/DailyChecklist'
import { useInterview } from '../context/InterviewContext'

export default function Dashboard() {
  const { progress } = useInterview()

  return (
    <div className="space-y-6">
      <StatsOverview />
      <SkillProgressCard progress={progress} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DailyChecklist />
        <WeeklyPlan />
      </div>
    </div>
  )
}
