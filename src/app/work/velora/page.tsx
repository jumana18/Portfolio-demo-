'use client';

import React from 'react';
import { DETAILED_CASE_STUDIES } from '@/data/portfolioData';
import { CaseStudyView } from '@/components/CaseStudyView';

export default function VeloraCaseStudyPage() {
  const caseStudy = DETAILED_CASE_STUDIES.find((c) => c.slug === 'velora')!;

  return <CaseStudyView caseStudy={caseStudy} />;
}
