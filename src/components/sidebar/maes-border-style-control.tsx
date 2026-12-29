import { BorderControl } from '@wordpress/components'
import { Icon, Stack } from '@wordpress/ui'
import { __ } from '@wordpress/i18n'
import {
	sidesTop,
	sidesBottom,
	sidesLeft,
	sidesRight,
	sidesAll,
} from '@wordpress/icons'

import { Color } from '@wordpress/components/build-types/palette-edit/types'

import { ContainerBackground } from '../../types/container_types'

interface Props {
	attribute: ContainerBackground
	setBackground: (item: ContainerBackground, index: number) => void
	index: number
	direction: 'top' | 'bottom' | 'left' | 'right' | 'all'
	colors: Color[]
}

function BorderStyleControl({
	attribute,
	setBackground,
	index,
	direction,
	colors,
}: Props) {
	const border = attribute.border[direction]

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

	return (
		<Stack align='center' gap='sm'>
			<Icon icon={icons[direction]} />
			<BorderControl
				className={
					attribute.fullWidth && (direction === 'left' || direction === 'right')
						? 'maes-disabled'
						: ''
				}
				label={label[direction]}
				hideLabelFromVision
				value={border}
				enableAlpha
				enableStyle
				onChange={(value) =>
					setBackground(
						{
							...attribute,
							border: {
								...attribute.border,
								[direction]: value,
							},
						},
						index,
					)
				}
				colors={colors}
			/>
		</Stack>
	)
}

export default BorderStyleControl
