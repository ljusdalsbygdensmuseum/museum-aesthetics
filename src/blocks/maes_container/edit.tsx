import { __ } from '@wordpress/i18n'
import {
	InnerBlocks,
	InspectorControls,
	useBlockProps,
	useSettings,
	store as blockEditStore,
} from '@wordpress/block-editor'
import {
	Button,
	PanelBody,
	__experimentalUnitControl as UnitControl,
} from '@wordpress/components'
import { Fieldset, Stack } from '@wordpress/ui'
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

	const setColumnBegEnd = () => {
		if (
			columns.block &&
			(attributes.inColumn.atBeg != (column.index === 0) ||
				attributes.inColumn.atEnd != (column.index + 1 === columns.childLength))
		) {
			setAttributes({
				inColumn: {
					isStackedOnMobile: columns.attibutes?.isStackedOnMobile
						? true
						: false,
					atBeg: column.index === 0,
					atEnd: column.index + 1 === columns.childLength,
				},
			})
		}
		if (
			!columns.block &&
			(attributes.inColumn.isStackedOnMobile ||
				attributes.inColumn.atBeg ||
				attributes.inColumn.atEnd)
		) {
			setAttributes({
				inColumn: {
					isStackedOnMobile: false,
					atBeg: false,
					atEnd: false,
				},
			})
		}
	}

	const setColumnStackedOnMobile = () => {
		if (
			columns.block &&
			columns.attibutes != null &&
			columns.attibutes.isStackedOnMobile !=
				attributes.inColumn.isStackedOnMobile
		) {
			setAttributes({
				inColumn: {
					...attributes.inColumn,
					isStackedOnMobile: columns.attibutes.isStackedOnMobile,
				},
			})
		}
	}

	// Stack on mobile in block & Parent column is at end or start on initial commit
	useEffect(() => {
		setColumnStackedOnMobile()
		setColumnBegEnd()
	}, [])

	// Stack on mobile in block on columns attribute change
	useEffect(() => setColumnStackedOnMobile(), [columns.attibutes])

	// Parent column is at end or start on column index change
	useEffect(() => setColumnBegEnd(), [column.index])

	return (
		<>
			<InspectorControls>
				<PanelBody title={__('General', 'maes-domain')}>
					<Fieldset.Root>
						<Fieldset.Legend>{__('Padding', 'maes-domain')}</Fieldset.Legend>
						<Stack gap='sm'>
							<UnitControl
								label={__('Vertical', 'maes-domain')}
								value={attributes.padding.vertical}
								onChange={(value) =>
									setAttributes({
										padding: { ...attributes.padding, vertical: value },
									})
								}
							/>
							<UnitControl
								label={__('Horizontal', 'maes-domain')}
								value={attributes.padding.horizontal}
								onChange={(value) =>
									setAttributes({
										padding: { ...attributes.padding, horizontal: value },
									})
								}
							/>
						</Stack>
					</Fieldset.Root>
					<hr />
					<UnitControl
						label={__('Margin Bottom', 'maes-domain')}
						value={attributes.margin}
						onChange={(value) => setAttributes({ margin: value })}
					/>
				</PanelBody>
				<PanelBody title={__('Backgrounds', 'maes-domain')}>
					<AnimatePresence>
						{attributes.backgrounds.map((item, index) => {
							return (
								<motion.div
									initial={{ opacity: 0 }}
									exit={{ opacity: 0 }}
									animate={{ opacity: 1 }}
									key={item.id}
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
									background: {
										cat: 0,
										color: 'rgba(0, 0, 0, .5)',
										gradient:
											'linear-gradient(0deg, #000 0%, transparent 100%)',
										image: undefined,
									},
									border: {
										multiple: false,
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
										all: {
											width: '0px',
											color: '',
											style: '',
										},
									},
									corner: {
										multiple: false,
										topLeft: {
											size: '0px',
										},
										topRight: {
											size: '0px',
										},
										bottomLeft: {
											size: '0px',
										},
										bottomRight: {
											size: '0px',
										},
										all: {
											size: '0px',
										},
									},
									offset: {
										multiple: false,
										top: '0px',
										bottom: '0px',
										left: '0px',
										right: '0px',
										all: '0px',
									},
									fade: {
										multiple: false,
										top: 0,
										bottom: 0,
										left: 0,
										right: 0,
										all: 0,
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
									id: id,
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
