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
	direction?: 'topLeft' | 'topRight' | 'bottomLeft' | 'bottomRight'
}

function CornerRadiusControl({
	attribute,
	setBackground,
	index,
	direction,
}: Props) {
	return (
		<UnitControl
			value={
				!attribute.corner.multiple && direction
					? attribute.corner[direction].size
					: attribute.corner.topLeft.size
			}
			onChange={(value) => {
				if (!attribute.corner.multiple && direction) {
					setBackground(
						{
							...attribute,
							corner: { ...attribute.corner, [direction]: { size: value } },
						},
						index,
					)
				} else {
					setBackground(
						{
							...attribute,
							corner: {
								...attribute.corner,
								topLeft: { size: value },
							},
						},
						index,
					)
				}
			}}
		/>
	)
}

export default CornerRadiusControl
