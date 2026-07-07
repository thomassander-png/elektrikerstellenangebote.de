import React from 'react';
import { RouteRecord } from 'vite-react-ssg';
import Layout from './components/Layout';
import Home from './pages/Home';
import Jobs from './pages/Jobs';
import JobDetail from './pages/JobDetail';
import Employers from './pages/Employers';
import CareerGuide from './components/CareerGuide';
import Impressum from './components/Impressum';

export const routes: RouteRecord[] = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'jobs', element: <Jobs /> },
      { path: 'jobs/:id', element: <JobDetail /> },
      { path: 'arbeitgeber', element: <Employers /> },
      { path: 'karriere-ratgeber', element: <CareerGuide /> },
      { path: 'impressum', element: <Impressum /> },
    ],
  },
];
