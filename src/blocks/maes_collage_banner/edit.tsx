import { __ } from '@wordpress/i18n'

import {
	InnerBlocks,
	InspectorControls,
	useBlockProps,
} from '@wordpress/block-editor'
import type { BlockEditProps } from '@wordpress/blocks'

import {
	CollageBanner,
	CollageImage,
	SidePrefRestSchema,
} from '../../types/collage_banner_types'

import { MediaPlaceholder } from '@wordpress/block-editor'
import { BaseControl, PanelBody } from '@wordpress/components'
import apiFetch from '@wordpress/api-fetch'

import { MAESImageGrid } from '../../components/maes-image-grid'
import { MAESCollageBanner } from '../../components/maes-collage-banner'

import './editor.scss'

export default function Edit({
	attributes,
	setAttributes,
}: BlockEditProps<CollageBanner>) {
	return (
		<>
			<InspectorControls>
				<PanelBody title='Images'>
					<BaseControl
						__nextHasNoMarginBottom
						label={__('Background Image', 'maes-domain')}
					>
						<MediaPlaceholder
							onSelect={(el) => {
								const image: CollageImage = {
									id: el.id,
									url: el.url,
									isVertical: el.width - el.height > 0 ? false : true,
								}
								setAttributes({ background: [image] })
							}}
							allowedTypes={['image']}
							multiple={false}
							labels={{ title: __('Image', 'maes-domain') }}
							mediaPreview={<MAESImageGrid images={attributes.background} />}
						></MediaPlaceholder>
					</BaseControl>
					<BaseControl
						__nextHasNoMarginBottom
						label={__('Collage images', 'maes-domain')}
					>
						<MediaPlaceholder
							onSelect={(el) => {
								const images: CollageImage[] = el.map((single) => {
									const image: CollageImage = {
										id: single.id,
										url: single.url,
										isVertical:
											single.sizes.full.width - single.sizes.full.height > 0
												? false
												: true,
									}
									apiFetch({
										path: `maes/v1/media/${single.id}`,
									}).then((data) => {
										if (
											typeof data == 'object' &&
											data != undefined &&
											SidePrefRestSchema.safeParse(data).success
										) {
											image.sidePref = SidePrefRestSchema.parse(data).side_pref
										} else {
											console.log(SidePrefRestSchema.safeParse(data))
										}
									})
									return image
								})
								setAttributes({ imgs: [...images] })
							}}
							allowedTypes={['image']}
							multiple={true}
							labels={{ title: __('Images', 'maes-domain') }}
							mediaPreview={<MAESImageGrid images={attributes.imgs} />}
						></MediaPlaceholder>
					</BaseControl>
				</PanelBody>
			</InspectorControls>
			<div {...useBlockProps()}>
				<MAESCollageBanner
					imgs={attributes.imgs}
					background={attributes.background[0]}
				>
					<InnerBlocks />
				</MAESCollageBanner>
			</div>
		</>
	)
}
