import domReady from '@wordpress/dom-ready'
import { createRoot } from '@wordpress/element'

import DOMPurify from 'dompurify'
import MAESContainer from '../../components/maes-container'
import { isJSON } from '../../utility/is-JSON'
import MAESContainerBackground from '../../components/maes-container-background'
import { ContainerAttributesSchema } from '../../types/container_types'

domReady(() => {
	const elements = document.querySelectorAll<HTMLElement>(
		'.wp-block-maes-container__background',
	)
	elements.forEach((element) => {
		const parent = element.closest<HTMLElement>('.wp-block-maes-container')

		// Attributes
		if (
			!parent ||
			!parent.dataset.attributes ||
			!isJSON(parent.dataset.attributes)
		) {
			throw new Error('attributes not found')
		}

		if (
			!ContainerAttributesSchema.safeParse(
				JSON.parse(parent.dataset.attributes),
			)
		) {
			throw new Error(
				ContainerAttributesSchema.safeParse(
					JSON.parse(parent.dataset.attributes),
				).error?.message,
			)
		}

		const attributes = ContainerAttributesSchema.parse(
			JSON.parse(parent.dataset.attributes),
		)

		const root = createRoot(element!)

		root.render(
			<>
				{attributes.backgrounds.map((item) => {
					return <MAESContainerBackground attributes={item} />
				})}
			</>,
		)
	})
})
