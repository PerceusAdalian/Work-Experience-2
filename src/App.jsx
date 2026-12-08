import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import DashboardLayout from './layout/DashboardLayout'
const OverviewPage = React.lazy(() => import('./pages/OverviewPage'))
const CustomersPage = React.lazy(() => import('./pages/CustomersPage'))
const ActivityPage = React.lazy(() => import('./pages/ActivityPage'))

export default function App() {
  return (
    <React.Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<OverviewPage />} />
          <Route path="/customers" element={<CustomersPage />} />
          <Route path="/activity" element={<ActivityPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </React.Suspense>
  )
}
