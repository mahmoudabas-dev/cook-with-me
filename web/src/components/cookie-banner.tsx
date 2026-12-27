import { Link } from 'react-router';
import { Cookie } from 'lucide-react';
import { useCookieBanner } from '@/hooks/use-cookie-banner';
import { updateGoogleConsent } from '@/lib/analytics';

/**
 * The consent banner. Nothing optional loads until a choice is made: the Google
 * tag starts with storage denied, and this is the only thing that grants it.
 */
export function CookieBanner() {
	const banner = useCookieBanner();

	if (!banner.isOpen) {
		return null;
	}

	const acceptAll = () => {
		banner.acceptAll();
		updateGoogleConsent({ analytics: true, marketing: true });
	};

	const rejectOptional = () => {
		banner.rejectOptional();
		updateGoogleConsent({ analytics: false, marketing: false });
	};

	const saveChoices = () => {
		banner.saveChoices();
		updateGoogleConsent({ analytics: banner.choices.analytics, marketing: banner.choices.marketing });
	};

	return (
		<div className="cookie-banner js-only" role="dialog" aria-label="Cookie choices" aria-modal="false">
			<div className="cookie-banner-inner">
				<span className="cookie-icon"><Cookie size={20} /></span>
				<div className="cookie-copy">
					<strong>Cookies, briefly.</strong>
					<p>
						We use cookies to measure how the site is used and, when ads run, to show them. Nothing optional loads until you
						choose. <Link to="/privacy">Privacy policy</Link>
					</p>
					{banner.isCustomizing && (
						<div className="cookie-toggles">
							<label>
								<input
									type="checkbox"
									checked={banner.choices.analytics}
									onChange={event => banner.setChoice('analytics', event.target.checked)}
								/>
								Measurement
							</label>
							<label>
								<input
									type="checkbox"
									checked={banner.choices.marketing}
									onChange={event => banner.setChoice('marketing', event.target.checked)}
								/>
								Advertising
							</label>
						</div>
					)}
				</div>
				<div className="cookie-actions">
					{banner.isCustomizing ? (
						<button className="button small" type="button" onClick={saveChoices}>Save choices</button>
					) : (
						<>
							<button className="button small" type="button" onClick={acceptAll}>Accept all</button>
							<button className="text-link" type="button" onClick={banner.customize}>Choose</button>
						</>
					)}
					<button className="text-link" type="button" onClick={rejectOptional}>Reject optional</button>
				</div>
			</div>
		</div>
	);
}
