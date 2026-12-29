import {
	CollapsibleCard,
	Card,
	Fieldset,
	Tabs,
	SelectControl,
	InputControl,
} from '@wordpress/ui'
import {
	Button,
	RangeControl,
	ToggleControl,
	AnglePickerControl,
	ColorPalette,
	GradientPicker,
} from '@wordpress/components'
import { MediaPlaceholder } from '@wordpress/block-editor'
import { trash } from '@wordpress/icons'
import { __ } from '@wordpress/i18n'

import FadeControl from '../../components/sidebar/maes-fade-control'
import DropShadowControl from '../../components/sidebar/maes-drop-shadow-control'
import OffsetControl from '../../components/sidebar/maes-offset-control'
import BorderStyleControl from '../../components/sidebar/maes-border-style-control'

import { Color } from '@wordpress/components/build-types/palette-edit/types'
import { GradientObject } from '@wordpress/components/build-types/gradient-picker/types'

import {
	ContainerAttributes,
	ContainerBackground,
} from '../../types/container_types'
import CornerRadiusControl from './maes-corner-radius-control'
import MultipleChoiceSetting from './maes-multiple-choice-setting'

interface Props {
	attributes: ContainerAttributes
	setBackground: (item: ContainerBackground, index: number) => void
	removeBackground: (index: number) => void
	index: number
	colorPalette: Color[]
	gradientPalette: GradientObject[]
}

function ContainerBackgroundControl({
	attributes,
	setBackground,
	removeBackground,
	index,
	colorPalette,
	gradientPalette,
}: Props) {
	const attribute = attributes.backgrounds[index]

	return (
		<CollapsibleCard.Root>
			<CollapsibleCard.Header>
				<Card.Title>
					{__('Background', 'maes-domain')} {attribute.id}
				</Card.Title>
			</CollapsibleCard.Header>
			<CollapsibleCard.Content>
				<ToggleControl
					label={__('Full width', 'maes-domain')}
					checked={attribute.fullWidth}
					onChange={(value) => {
						setBackground({ ...attribute, fullWidth: value }, index)
					}}
				/>
				<hr />
				<MultipleChoiceSetting
					legend={__('Offset', 'maes-domain')}
					setMultiple={() =>
						setBackground(
							{
								...attribute,
								offset: {
									...attribute.offset,
									multiple: !attribute.offset.multiple,
								},
							},
							index,
						)
					}
					isMultiple={attribute.offset.multiple}
					single={
						<OffsetControl
							attribute={attribute}
							setBackground={setBackground}
							index={index}
							direction='all'
						/>
					}
					multiple={
						<>
							<OffsetControl
								attribute={attribute}
								setBackground={setBackground}
								index={index}
								direction='top'
							/>

							<OffsetControl
								attribute={attribute}
								setBackground={setBackground}
								index={index}
								direction='bottom'
							/>
							<OffsetControl
								attribute={attribute}
								setBackground={setBackground}
								index={index}
								direction='left'
							/>

							<OffsetControl
								attribute={attribute}
								setBackground={setBackground}
								index={index}
								direction='right'
							/>
						</>
					}
				/>
				<hr />
				<AnglePickerControl
					label={__('Rotation', 'maes-domain')}
					value={attribute.rotation}
					onChange={(value) =>
						setBackground({ ...attribute, rotation: value }, index)
					}
				/>
				<hr />
				<RangeControl
					label={__('Opacity', 'maes-domain')}
					value={attribute.opacity}
					onChange={(value) =>
						setBackground({ ...attribute, opacity: value ? value : 100 }, index)
					}
					initialPosition={100}
				/>
				<hr />
				<MultipleChoiceSetting
					legend={__('Fade', 'maes-domain')}
					setMultiple={() =>
						setBackground(
							{
								...attribute,
								fade: {
									...attribute.fade,
									multiple: !attribute.fade.multiple,
								},
							},
							index,
						)
					}
					isMultiple={attribute.fade.multiple}
					single={
						<FadeControl
							attribute={attribute}
							setBackground={setBackground}
							index={index}
							direction='all'
						/>
					}
					multiple={
						<>
							<FadeControl
								attribute={attribute}
								setBackground={setBackground}
								index={index}
								direction='top'
							/>
							<FadeControl
								attribute={attribute}
								setBackground={setBackground}
								index={index}
								direction='bottom'
							/>
							<FadeControl
								attribute={attribute}
								setBackground={setBackground}
								index={index}
								direction='left'
							/>
							<FadeControl
								attribute={attribute}
								setBackground={setBackground}
								index={index}
								direction='right'
							/>
						</>
					}
				/>
				<hr />
				<Fieldset.Root>
					<Fieldset.Legend>{__('Background', 'maes-domain')}</Fieldset.Legend>
					<Tabs.Root
						value={attribute.background.cat}
						onValueChange={(value) =>
							setBackground(
								{
									...attribute,
									background: { ...attribute.background, cat: value },
								},
								index,
							)
						}
					>
						<Tabs.List>
							<Tabs.Tab value={0}>col</Tabs.Tab>
							<Tabs.Tab value={1}>grad</Tabs.Tab>
							<Tabs.Tab value={2}>img</Tabs.Tab>
						</Tabs.List>
						<Tabs.Panel value={0}>
							<ColorPalette
								colors={colorPalette}
								enableAlpha
								value={attribute.background.color}
								onChange={(value) => {
									setBackground(
										{
											...attribute,
											background: { ...attribute.background, color: value },
										},
										index,
									)
								}}
							/>
						</Tabs.Panel>
						<Tabs.Panel value={1}>
							<GradientPicker
								gradients={gradientPalette}
								value={attribute.background.gradient}
								onChange={(value) => {
									setBackground(
										{
											...attribute,
											background: { ...attribute.background, gradient: value },
										},
										index,
									)
								}}
							/>
						</Tabs.Panel>
						<Tabs.Panel value={2}>
							<MediaPlaceholder
								allowedTypes={['image']}
								multiple={false}
								onSelect={(value) =>
									setBackground(
										{
											...attribute,
											background: {
												...attribute.background,
												image: {
													...attribute.background.image,
													url: value.url,
												},
											},
										},
										index,
									)
								}
								mediaPreview={
									<>
										<img
											src={
												attribute.background.image?.url
													? attribute.background.image.url
													: undefined
											}
										/>
									</>
								}
							/>
							<SelectControl
								label={__('Size', 'maes-domain')}
								items={[
									{ label: __('Default', 'maes-domain'), value: 'default' },
									{ label: __('Cover', 'maes-domain'), value: 'cover' },
									{ label: __('Contain', 'maes-domain'), value: 'contain' },
									{ label: __('Custom', 'maes-domain'), value: 'custom' },
								]}
								value={attribute.background.image?.size} //           needs an object {label, value}
								onValueChange={(value) =>
									setBackground(
										{
											...attribute,
											background: {
												...attribute.background,
												image: {
													...attribute.background.image,
													size: value?.value,
												},
											},
										},
										index,
									)
								}
							/>
							{attribute.background.image?.size == 'custom' && (
								<InputControl
									label={__('Custom size', 'maes-domain')}
									value={
										attribute.background.image.customSize
											? attribute.background.image.customSize
											: ''
									}
									onValueChange={(value) =>
										setBackground(
											{
												...attribute,
												background: {
													...attribute.background,
													image: {
														...attribute.background.image,
														customSize: value,
													},
												},
											},
											index,
										)
									}
								/>
							)}
						</Tabs.Panel>
					</Tabs.Root>
				</Fieldset.Root>
				<hr />
				<MultipleChoiceSetting
					legend={__('Border', 'maes-domain')}
					setMultiple={() =>
						setBackground(
							{
								...attribute,
								border: {
									...attribute.border,
									multiple: !attribute.border.multiple,
								},
							},
							index,
						)
					}
					isMultiple={attribute.border.multiple}
					single={
						<BorderStyleControl
							attribute={attribute}
							setBackground={setBackground}
							index={index}
							direction='all'
							colors={colorPalette}
						/>
					}
					multiple={
						<>
							<BorderStyleControl
								attribute={attribute}
								setBackground={setBackground}
								index={index}
								direction='top'
								colors={colorPalette}
							/>
							<BorderStyleControl
								attribute={attribute}
								setBackground={setBackground}
								index={index}
								direction='bottom'
								colors={colorPalette}
							/>
							<BorderStyleControl
								attribute={attribute}
								setBackground={setBackground}
								index={index}
								direction='left'
								colors={colorPalette}
							/>
							<BorderStyleControl
								attribute={attribute}
								setBackground={setBackground}
								index={index}
								direction='right'
								colors={colorPalette}
							/>
						</>
					}
				/>
				<hr />
				<MultipleChoiceSetting
					legend={__('Corner radius', 'maes-domain')}
					setMultiple={() =>
						setBackground(
							{
								...attribute,
								corner: {
									...attribute.corner,
									multiple: !attribute.corner.multiple,
								},
							},
							index,
						)
					}
					isMultiple={attribute.corner.multiple}
					single={
						<CornerRadiusControl
							attribute={attribute}
							setBackground={setBackground}
							index={index}
							direction='all'
						/>
					}
					multiple={
						<>
							<CornerRadiusControl
								attribute={attribute}
								setBackground={setBackground}
								index={index}
								direction='topLeft'
							/>
							<CornerRadiusControl
								attribute={attribute}
								setBackground={setBackground}
								index={index}
								direction='topRight'
							/>
							<CornerRadiusControl
								attribute={attribute}
								setBackground={setBackground}
								index={index}
								direction='bottomLeft'
							/>
							<CornerRadiusControl
								attribute={attribute}
								setBackground={setBackground}
								index={index}
								direction='bottomRight'
							/>
						</>
					}
				/>
				<hr />
				<DropShadowControl
					attribute={attribute}
					setBackground={setBackground}
					index={index}
					colors={colorPalette}
				/>
				<hr />
				<Button
					__next40pxDefaultSize
					icon={trash}
					isDestructive
					onClick={() => {
						removeBackground(index)
					}}
				>
					{__('Delete', 'maes-domain')}
				</Button>
			</CollapsibleCard.Content>
		</CollapsibleCard.Root>
	)
}

export default ContainerBackgroundControl
