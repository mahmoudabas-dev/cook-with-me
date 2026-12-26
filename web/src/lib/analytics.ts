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

/**
 * The inline tag body. Exported so the root document can render it verbatim.
 *
 * The defaults read the visitor's stored choice, so a returning visitor who
 * accepted keeps storage granted from the first hit of the page rather than
 * falling back to denied until the banner is answered again. No stored choice
 * means denied.
 */
export const googleTagScript = (measurementId: string): string =>
	`window.dataLayer=window.dataLayer||[];function gtag(){window.dataLayer.push(arguments);}` +
	`var cc=null;try{var m=document.cookie.match(/(?:^|; )cc_cookie=([^;]*)/);if(m){cc=JSON.parse(decodeURIComponent(m[1])).categories||null;}}catch(e){}` +
	`function ok(c){return !!cc&&cc.indexOf(c)>-1;}` +
	`gtag('consent','default',{ad_storage:ok('marketing')?'granted':'denied',ad_user_data:ok('marketing')?'granted':'denied',ad_personalization:ok('marketing')?'granted':'denied',analytics_storage:ok('analytics')?'granted':'denied',wait_for_update:500});` +
	`gtag('js',new Date());gtag('config',${JSON.stringify(measurementId)},{anonymize_ip:true});`;
