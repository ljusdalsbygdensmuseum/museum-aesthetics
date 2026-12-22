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
	return (
		<UnitControl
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
	)
}

export default CornerRadiusControl
