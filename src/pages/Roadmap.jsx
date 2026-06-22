import { motion } from 'framer-motion'
import { INTERVIEW_ROADMAP, SKILLS } from '../data/defaultPlan'
import { Link } from 'react-router-dom'

export default function Roadmap() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">🗺️ Interview Crack Roadmap</h1>
        <p className="opacity-70">12-week plan to crack real-world tech interviews — follow this step by step</p>
      </div>

      <div className="card bg-gradient-to-r from-primary/20 to-accent/20 shadow-md">
        <div className="card-body">
          <h2 className="card-title">🎯 Skills You'll Master</h2>
          <div className="flex flex-wrap gap-2">
            {SKILLS.map((s) => (
              <span key={s.id} className={`badge badge-lg badge-${s.color}`}>
                {s.icon} {s.label}
              </span>
            ))}
          </div>
          <div className="flex gap-2 mt-4">
            <Link to="/practice" className="btn btn-primary btn-sm">Start Practicing</Link>
            <Link to="/interview" className="btn btn-outline btn-sm">Mock Interview</Link>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {INTERVIEW_ROADMAP.map((phase, i) => (
          <motion.div
            key={phase.phase}
            className="card bg-base-100 shadow-md"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="card-body">
              <h3 className="card-title text-lg">
                <span className="badge badge-primary mr-2">{i + 1}</span>
                {phase.phase}
              </h3>
              <ul className="space-y-2 mt-2">
                {phase.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm">
                    <input type="checkbox" className="checkbox checkbox-primary checkbox-sm mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="card bg-base-100 shadow-md">
        <div className="card-body">
          <h2 className="card-title">💡 Pro Tips for Real Interviews</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="space-y-2">
              <p className="font-semibold">Before the Interview</p>
              <ul className="list-disc list-inside opacity-80 space-y-1">
                <li>Research company products & tech stack</li>
                <li>Prepare 5 STAR stories for HR rounds</li>
                <li>Test your mic/camera for virtual rounds</li>
                <li>Keep pen, paper, and water ready</li>
              </ul>
            </div>
            <div className="space-y-2">
              <p className="font-semibold">During the Interview</p>
              <ul className="list-disc list-inside opacity-80 space-y-1">
                <li>Repeat the question back to confirm understanding</li>
                <li>Think aloud — silence kills interviews</li>
                <li>Ask clarifying questions before coding</li>
                <li>Always discuss time/space complexity</li>
              </ul>
            </div>
            <div className="space-y-2">
              <p className="font-semibold">DSA Round Strategy</p>
              <ul className="list-disc list-inside opacity-80 space-y-1">
                <li>Brute force first, then optimize</li>
                <li>Write clean code with meaningful variable names</li>
                <li>Test with edge cases before saying done</li>
                <li>Know 150 LeetCode mediums as baseline</li>
              </ul>
            </div>
            <div className="space-y-2">
              <p className="font-semibold">After the Interview</p>
              <ul className="list-disc list-inside opacity-80 space-y-1">
                <li>Log everything in your Journal immediately</li>
                <li>Bookmark questions you struggled with</li>
                <li>Send thank-you email within 24 hours</li>
                <li>Practice weak areas the same day</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
