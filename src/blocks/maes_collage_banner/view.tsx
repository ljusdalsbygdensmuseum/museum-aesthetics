import domReady from '@wordpress/dom-ready'
import { createRoot } from '@wordpress/element'

import { MAESCollageBanner } from '../../components/maes-collage-banner'
import { isJSON } from '../../utility/is-JSON'
import { CollageBannerSchema } from '../../types/collage_banner_types'
import { MAESCollage } from '../../components/maes-collage'

domReady(() => {
	const elements = document.querySelectorAll<HTMLElement>(
		'.wp-block-maes-collage-banner__background',
	)
	elements.forEach((element) => {
		const parent = element.closest<HTMLElement>('.wp-block-maes-collage-banner')

		// Attributes
		if (
			!parent ||
			!parent.dataset.attributes ||
			!isJSON(parent.dataset.attributes)
		) {
			throw new Error('attributes not found')
		}

		if (!CollageBannerSchema.safeParse(JSON.parse(parent.dataset.attributes))) {
			throw new Error(
				CollageBannerSchema.safeParse(JSON.parse(parent.dataset.attributes))
					.error?.message,
			)
		}

		const attributes = CollageBannerSchema.parse(
			JSON.parse(parent.dataset.attributes),
		)

		const root = createRoot(element!)

		root.render(
			<>
				<MAESCollage
					background={attributes.background[0]}
					imgs={attributes.imgs}
				/>
			</>,
		)
	})
})
