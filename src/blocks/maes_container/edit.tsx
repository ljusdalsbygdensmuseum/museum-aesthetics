import { __ } from '@wordpress/i18n'
import {
	InnerBlocks,
	InspectorControls,
	useBlockProps,
	useSettings,
	store as blockEditStore,
} from '@wordpress/block-editor'
import { Button, PanelBody } from '@wordpress/components'
import { create } from '@wordpress/icons'
import { BlockEditProps } from '@wordpress/blocks'
import { useSelect } from '@wordpress/data'

import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'

import ContainerBackgroundControl from '../../components/sidebar/maes-container-background-control'
import MAESContainer from '../../components/maes-container'

import { Color } from '@wordpress/components/build-types/palette-edit/types'

import {
	ContainerAttributes,
	ContainerBackground,
} from '../../types/container_types'

import './editor.scss'

export default function Edit({
	attributes,
	setAttributes,
	clientId,
}: BlockEditProps<ContainerAttributes>) {
	// Grab parents
	const { columns, column } = useSelect((select) => {
		const columns = select(blockEditStore).getBlockParentsByBlockName(
			clientId,
			'core/columns',
			true,
		)

		const column = select(blockEditStore).getBlockParentsByBlockName(
			clientId,
			'core/column',
			true,
		)
		return {
			columns: {
				block: columns[0],
				attibutes: select(blockEditStore).getBlockAttributes(columns[0]),
				childLength: select(blockEditStore).getBlock(columns[0])?.innerBlocks
					.length,
			},
			column: {
				block: column[0],
				index: select(blockEditStore).getBlockIndex(column[0]),
			},
		}
	})

	// could be refactored to work with multiple palettes
	const colorPalette: Color[] = useSettings('color.palette.theme')[0]

	const gradientPalette = colorPalette.map((color) => {
		return {
			name: color.name,
			slug: color.slug + '-gradient',
			gradient: `linear-gradient(0deg, ${color.color} 0%, transparent 100%)`,
		}
	})

	const setBackground = (item: ContainerBackground, index: number) => {
		setAttributes((oldAttributes) => {
			const newAttributes = structuredClone(oldAttributes)

			newAttributes.backgrounds[index] = {
				...newAttributes.backgrounds[index],
				...item,
			}

			return newAttributes
		})
	}

	const removeBackground = (index: number) => {
		setAttributes((oldAttributes) => {
			const newAttributes = structuredClone(oldAttributes)

			newAttributes.backgrounds.splice(index, 1)

			return newAttributes
		})
	}

	// Stack on mobile in block
	useEffect(() => {
		if (columns.block && columns.attibutes) {
			attributes.backgrounds.forEach((item, index) => {
				if (
					columns.attibutes != null &&
					columns.attibutes.isStackedOnMobile != item.inColumn.stackOnMobile
				) {
					setBackground(
						{
							...item,
							inColumn: {
								...item.inColumn,
								stackOnMobile: columns.attibutes.isStackedOnMobile,
							},
						},
						index,
					)
				}
			})
		}
	}, [columns.attibutes])

	useEffect(() => {
		if (columns.block) {
			//Checks and sets if parent column is at end or start
			if (column.index === 0) {
				attributes.backgrounds.forEach((item, index) => {
					if (!item.inColumn.atBeg) {
						setBackground(
							{ ...item, inColumn: { ...item.inColumn, atBeg: true } },
							index,
						)
					}
				})
			} else {
				attributes.backgrounds.forEach((item, index) => {
					if (item.inColumn.atBeg) {
						setBackground(
							{ ...item, inColumn: { ...item.inColumn, atBeg: false } },
							index,
						)
					}
				})
			}
			if (column.index + 1 === columns.childLength) {
				attributes.backgrounds.forEach((item, index) => {
					if (!item.inColumn.atEnd) {
						setBackground(
							{ ...item, inColumn: { ...item.inColumn, atEnd: true } },
							index,
						)
					}
				})
			} else {
				attributes.backgrounds.forEach((item, index) => {
					if (item.inColumn.atEnd) {
						setBackground(
							{ ...item, inColumn: { ...item.inColumn, atEnd: false } },
							index,
						)
					}
				})
			}
		}
	}, [column.index])

	return (
		<>
			<InspectorControls>
				<PanelBody title={__('Style', 'maes-domain')}>
					<AnimatePresence>
						{attributes.backgrounds.map((item, index) => {
							return (
								<motion.div
									initial={{ opacity: 0 }}
									exit={{ opacity: 0 }}
									animate={{ opacity: 1 }}
									key={item.id}
									layout
								>
									<ContainerBackgroundControl
										attributes={attributes}
										setBackground={setBackground}
										removeBackground={removeBackground}
										index={index}
										colorPalette={colorPalette}
										gradientPalette={gradientPalette}
									/>
								</motion.div>
							)
						})}
					</AnimatePresence>

					<Button
						icon={create}
						variant='tertiary'
						onClick={() => {
							setAttributes((oldAttributes) => {
								const newAttributes = structuredClone(oldAttributes)

								const prevHighId =
									oldAttributes.backgrounds && oldAttributes.backgrounds.length
										? structuredClone(oldAttributes)
												.backgrounds.sort((a, b) => a.id - b.id)
												.at(-1).id
										: 0
								const id = prevHighId ? prevHighId + 1 : 1

								newAttributes.backgrounds.push({
									border: {
										top: {
											width: '0px',
											color: '',
											style: '',
										},
										bottom: {
											width: '0px',
											color: '',
											style: '',
										},
										left: {
											width: '0px',
											color: '',
											style: '',
										},
										right: {
											width: '0px',
											color: '',
											style: '',
										},
									},
									offset: {
										top: '0px',
										bottom: '0px',
										left: '0px',
										right: '0px',
									},
									fade: {
										horizontal: {
											toggle: false,
											width: 15,
										},
										vertical: {
											toggle: false,
											width: 15,
										},
									},
									shadow: {
										toggle: false,
										horizontal: '0px',
										vertical: '0px',
										size: '0px',
										color: '#000',
									},
									fullWidth: false,
									opacity: 100,
									rotation: 0,
									gradientBackground: false,
									background: 'rgba(0, 0, 0, .5)',
									id: id,
									inColumn: {
										stackOnMobile: false,
										atEnd: false,
										atBeg: false,
									},
								})

								return newAttributes
							})
						}}
					>
						{__('Add More', 'maes-domain')}
					</Button>
				</PanelBody>
			</InspectorControls>
			<div {...useBlockProps()}>
				<MAESContainer attributes={attributes}>
					<InnerBlocks />
				</MAESContainer>
			</div>
		</>
	)
}
