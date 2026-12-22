import { __ } from '@wordpress/i18n'
import {
	cornerBottomLeft,
	cornerBottomRight,
	cornerTopLeft,
	cornerTopRight,
	cornerAll,
	link,
} from '@wordpress/icons'
import { ContainerBackground } from '../../types/container_types'
import { __experimentalUnitControl as UnitControl } from '@wordpress/components'
import { Icon, Stack } from '@wordpress/ui'

interface Props {
	attribute: ContainerBackground
	setBackground: (item: ContainerBackground, index: number) => void
	index: number
	direction: 'topLeft' | 'topRight' | 'bottomLeft' | 'bottomRight' | 'all'
}

function CornerRadiusControl({
	attribute,
	setBackground,
	index,
	direction,
}: Props) {
	const icons = {
		topLeft: cornerTopLeft,
		topRight: cornerTopRight,
		bottomLeft: cornerBottomLeft,
		bottomRight: cornerBottomRight,
		all: cornerAll,
	}
	const label = {
		topLeft: __('Top left', 'maes-domain'),
		topRight: __('Top right', 'maes-domain'),
		bottomLeft: __('Bottom left', 'maes-domain'),
		bottomRight: __('Bottom right', 'maes-domain'),
		all: __('All corners', 'maes-domain'),
	}
	return (
		<Stack align='center' gap='sm'>
			<Icon icon={icons[direction]} />
			<UnitControl
				label={label[direction]}
				hideLabelFromVision
				value={attribute.corner[direction].size}
				onChange={(value) =>
					setBackground(
						{
							...attribute,
							corner: { ...attribute.corner, [direction]: { size: value } },
						},
						index,
					)
				}
			/>
		</Stack>
	)
}

export default CornerRadiusControl
