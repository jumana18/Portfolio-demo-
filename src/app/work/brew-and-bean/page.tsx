'use client';

import React from 'react';
import { DETAILED_CASE_STUDIES } from '@/data/portfolioData';
import { CaseStudyView } from '@/components/CaseStudyView';

export default function BrewAndBeanCaseStudyPage() {
  const caseStudy = DETAILED_CASE_STUDIES.find((c) => c.slug === 'brew-and-bean')!;

  return <CaseStudyView caseStudy={caseStudy} />;
}
