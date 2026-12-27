import type { StaticImageData } from "next/image";

import blokpilotAdminOverview from "@/assets/projects/blokpilot-admin-overview.webp";
import blokpilotAdminOverviewDark from "@/assets/projects/blokpilot-admin-overview-dark.webp";
import blokpilotAdminProjects from "@/assets/projects/blokpilot-admin-projects.webp";
import blokpilotAdminProjectsDark from "@/assets/projects/blokpilot-admin-projects-dark.webp";
import blokpilotFloorPlan from "@/assets/projects/blokpilot-floor-plan.webp";
import blokpilotFloorPlanDark from "@/assets/projects/blokpilot-floor-plan-dark.webp";
import blokpilotHome from "@/assets/projects/blokpilot-home.webp";
import blokpilotHomeDark from "@/assets/projects/blokpilot-home-dark.webp";
import blokpilotLanding from "@/assets/projects/blokpilot-landing.webp";
import blokpilotLandingDark from "@/assets/projects/blokpilot-landing-dark.webp";
import blokpilotLandingBrands from "@/assets/projects/blokpilot-landing-brands.webp";
import blokpilotLandingBrandsDark from "@/assets/projects/blokpilot-landing-brands-dark.webp";
import blokpilotLandingSteps from "@/assets/projects/blokpilot-landing-steps.webp";
import blokpilotLandingStepsDark from "@/assets/projects/blokpilot-landing-steps-dark.webp";
import blokpilotMobileApartments from "@/assets/projects/blokpilot-mobile-apartments.webp";
import blokpilotMobileApartmentsDark from "@/assets/projects/blokpilot-mobile-apartments-dark.webp";
import blokpilotMobileHome from "@/assets/projects/blokpilot-mobile-home.webp";
import blokpilotMobileHomeDark from "@/assets/projects/blokpilot-mobile-home-dark.webp";
import blokpilotMobileProgress from "@/assets/projects/blokpilot-mobile-progress.webp";
import blokpilotMobileProgressDark from "@/assets/projects/blokpilot-mobile-progress-dark.webp";
import blokpilotMobileUnit from "@/assets/projects/blokpilot-mobile-unit.webp";
import blokpilotMobileUnitDark from "@/assets/projects/blokpilot-mobile-unit-dark.webp";
import blokpilotProject from "@/assets/projects/blokpilot-project.webp";
import blokpilotProjectDark from "@/assets/projects/blokpilot-project-dark.webp";
import blokpilotProjects from "@/assets/projects/blokpilot-projects.webp";
import blokpilotProjectsDark from "@/assets/projects/blokpilot-projects-dark.webp";
import blokpilotTourOverview from "@/assets/projects/blokpilot-tour-overview.webp";
import blokpilotTourOverviewDark from "@/assets/projects/blokpilot-tour-overview-dark.webp";
import blokpilotTourWalk from "@/assets/projects/blokpilot-tour-walk.webp";
import blokpilotTourWalkDark from "@/assets/projects/blokpilot-tour-walk-dark.webp";
import livesuitSite from "@/assets/projects/livesuit-site.webp";
import livesuitSiteDark from "@/assets/projects/livesuit-site-dark.webp";
import taskcivicCitizen from "@/assets/projects/taskcivic-citizen.webp";
import taskcivicCitizenDark from "@/assets/projects/taskcivic-citizen-dark.webp";
import taskcivicLanding from "@/assets/projects/taskcivic-landing.webp";
import taskcivicLandingDark from "@/assets/projects/taskcivic-landing-dark.webp";
import taskcivicMobileHome from "@/assets/projects/taskcivic-mobile-home.webp";
import taskcivicMobileHomeDark from "@/assets/projects/taskcivic-mobile-home-dark.webp";
import taskcivicMobileMap from "@/assets/projects/taskcivic-mobile-map.webp";
import taskcivicMobileMapDark from "@/assets/projects/taskcivic-mobile-map-dark.webp";
import taskcivicMobileReport from "@/assets/projects/taskcivic-mobile-report.webp";
import taskcivicMobileReportDark from "@/assets/projects/taskcivic-mobile-report-dark.webp";
import taskcivicMobileTask from "@/assets/projects/taskcivic-mobile-task.webp";
import taskcivicMobileTaskDark from "@/assets/projects/taskcivic-mobile-task-dark.webp";

/** One screen in both of the site's themes, the same size in each. */
export interface Screenshot {
  light: StaticImageData;
  dark: StaticImageData;
}

/*
 * Every project screenshot, light and dark. Take the two together, of the same
 * screen in the same state, so that switching theme changes only the colours.
 */
export const screenshots = {
  blokpilotAdminOverview: { light: blokpilotAdminOverview, dark: blokpilotAdminOverviewDark },
  blokpilotAdminProjects: { light: blokpilotAdminProjects, dark: blokpilotAdminProjectsDark },
  blokpilotFloorPlan: { light: blokpilotFloorPlan, dark: blokpilotFloorPlanDark },
  blokpilotHome: { light: blokpilotHome, dark: blokpilotHomeDark },
  blokpilotLanding: { light: blokpilotLanding, dark: blokpilotLandingDark },
  blokpilotLandingBrands: { light: blokpilotLandingBrands, dark: blokpilotLandingBrandsDark },
  blokpilotLandingSteps: { light: blokpilotLandingSteps, dark: blokpilotLandingStepsDark },
  blokpilotMobileApartments: { light: blokpilotMobileApartments, dark: blokpilotMobileApartmentsDark },
  blokpilotMobileHome: { light: blokpilotMobileHome, dark: blokpilotMobileHomeDark },
  blokpilotMobileProgress: { light: blokpilotMobileProgress, dark: blokpilotMobileProgressDark },
  blokpilotMobileUnit: { light: blokpilotMobileUnit, dark: blokpilotMobileUnitDark },
  blokpilotProject: { light: blokpilotProject, dark: blokpilotProjectDark },
  blokpilotProjects: { light: blokpilotProjects, dark: blokpilotProjectsDark },
  blokpilotTourOverview: { light: blokpilotTourOverview, dark: blokpilotTourOverviewDark },
  blokpilotTourWalk: { light: blokpilotTourWalk, dark: blokpilotTourWalkDark },
  livesuitSite: { light: livesuitSite, dark: livesuitSiteDark },
  taskcivicCitizen: { light: taskcivicCitizen, dark: taskcivicCitizenDark },
  taskcivicLanding: { light: taskcivicLanding, dark: taskcivicLandingDark },
  taskcivicMobileHome: { light: taskcivicMobileHome, dark: taskcivicMobileHomeDark },
  taskcivicMobileMap: { light: taskcivicMobileMap, dark: taskcivicMobileMapDark },
  taskcivicMobileReport: { light: taskcivicMobileReport, dark: taskcivicMobileReportDark },
  taskcivicMobileTask: { light: taskcivicMobileTask, dark: taskcivicMobileTaskDark },
} satisfies Record<string, Screenshot>;
