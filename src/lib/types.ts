import { LOCALES } from "./constants";

declare module "next-intl" {
    interface AppConfig {
        Locale: (typeof LOCALES)[number];
    }
}
