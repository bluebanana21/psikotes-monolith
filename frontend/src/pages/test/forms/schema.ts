import { z } from "zod";

export const onboardingschema = z.object({});

export type onBoardingSchema = z.infer<typeof onboardingschema>;
