/**
 * Google Analytics wiring, kept in one place so the consent banner is the only
 * thing that can grant it.
 *
 * The tag is loaded with Consent Mode v2 defaults set to `denied`, which means
 * it sends nothing that needs storage until the visitor accepts. `updateConsent`
 * is what the banner calls, and it is a no-op when no measurement ID is
 * configured, so the banner works before analytics exists.
 */
declare global {
	interface Window {
		gtag?: (...args: unknown[]) => void;
		dataLayer?: unknown[];
	}
}

export type ConsentChoice = { analytics: boolean; marketing: boolean };

export const updateGoogleConsent = ({ analytics, marketing }: ConsentChoice): void => {
	window.gtag?.('consent', 'update', {
		analytics_storage: analytics ? 'granted' : 'denied',
		ad_storage: marketing ? 'granted' : 'denied',
		ad_user_data: marketing ? 'granted' : 'denied',
		ad_personalization: marketing ? 'granted' : 'denied',
	});
};

/** The inline tag body. Exported so the root document can render it verbatim. */
export const googleTagScript = (measurementId: string): string =>
	`window.dataLayer=window.dataLayer||[];function gtag(){window.dataLayer.push(arguments);}` +
	`gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});` +
	`gtag('js',new Date());gtag('config',${JSON.stringify(measurementId)},{anonymize_ip:true});`;
