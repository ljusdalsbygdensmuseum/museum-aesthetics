import domReady from '@wordpress/dom-ready'
import { createRoot } from '@wordpress/element'

import DOMPurify from 'dompurify'
import MAESContainer from '../../components/maes-container'
import { isJSON } from '../../utility/is-JSON'
import MAESContainerBackground from '../../components/maes-container-background'
import { ContainerAttributesSchema } from '../../types/container_types'

domReady(() => {
	const elements = document.querySelectorAll<HTMLElement>(
		'.wp-block-maes-container',
	)
	elements.forEach((element) => {
		const root = createRoot(element!)
		if (!element.dataset.attributes || !isJSON(element.dataset.attributes)) {
			throw new Error('attributes not found')
		}

		let attributes = JSON.parse(element.dataset.attributes)

		console.log(attributes)
		console.log(ContainerAttributesSchema.safeParse(attributes))

		/*if (!ContainerAttributesSchema.safeParse(attributes)) {
			return
		}

		root.render(
			<>
				{ContainerAttributesSchema.parse(attributes).backgrounds.map((item) => {
					return <MAESContainerBackground attributes={item} height={'200px'} />
				})}
			</>,
		)*/
	})
})
