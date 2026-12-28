import { RangeControl } from '@wordpress/components'
import { Icon, Stack } from '@wordpress/ui'
import { __ } from '@wordpress/i18n'
import {
	sidesTop,
	sidesBottom,
	sidesLeft,
	sidesRight,
	sidesAll,
} from '@wordpress/icons'
import { ContainerBackground } from '../../types/container_types'

interface Props {
	attribute: ContainerBackground
	setBackground: (item: ContainerBackground, index: number) => void
	index: number
	direction: 'top' | 'bottom' | 'left' | 'right' | 'all'
}

function FadeControl({ attribute, setBackground, index, direction }: Props) {
	const fade = attribute.fade[direction]

	const icons = {
		top: sidesTop,
		bottom: sidesBottom,
		left: sidesLeft,
		right: sidesRight,
		all: sidesAll,
	}
	const label = {
		top: __('Top', 'maes-domain'),
		bottom: __('Bottom', 'maes-domain'),
		left: __('Left', 'maes-domain'),
		right: __('Right', 'maes-domain'),
		all: __('All Borders', 'maes-domain'),
	}

	const moveOposite = (
		value: number | undefined,
		primary: 'top' | 'bottom' | 'left' | 'right',
		oposing: 'top' | 'bottom' | 'left' | 'right',
	) => {
		const primaryValue = attribute.fade[primary] ? attribute.fade[primary] : 0
		const oposingValue = attribute.fade[oposing] ? attribute.fade[oposing] : 0

		setBackground(
			{
				...attribute,
				fade: {
					...attribute.fade,
					[primary]: value,
					[oposing]:
						primaryValue > 100 - oposingValue
							? 100 - primaryValue
							: oposingValue,
				},
			},
			index,
		)
	}

	return (
		<Stack align='center' gap='sm'>
			<Icon icon={icons[direction]} />
			<div>
				<RangeControl
					label={label[direction]}
					hideLabelFromVision
					min={0}
					max={100}
					initialPosition={0}
					value={fade}
					onChange={(value) => {
						switch (direction) {
							case 'top':
								moveOposite(value, 'top', 'bottom')
								break
							case 'bottom':
								moveOposite(value, 'bottom', 'top')
								break
							case 'left':
								moveOposite(value, 'left', 'right')
								break
							case 'right':
								moveOposite(value, 'right', 'left')
								break
							case 'all':
								setBackground(
									{
										...attribute,
										fade: {
											...attribute.fade,
											[direction]: value,
										},
									},
									index,
								)
								break
						}
					}}
					style={{ position: 'inherit' }}
				/>
			</div>
		</Stack>
	)
}

export default FadeControl
