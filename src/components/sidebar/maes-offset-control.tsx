import { __experimentalUnitControl as UnitControl } from '@wordpress/components'
import { Icon, Stack } from '@wordpress/ui'
import {
	sidesTop,
	sidesBottom,
	sidesLeft,
	sidesRight,
	sidesAll,
} from '@wordpress/icons'
import { __ } from '@wordpress/i18n'
import { ContainerBackground } from '../../types/container_types'

interface Props {
	attribute: ContainerBackground
	setBackground: (item: ContainerBackground, index: number) => void
	index: number
	direction: 'top' | 'bottom' | 'left' | 'right' | 'all'
}

function OffsetControl({ attribute, setBackground, index, direction }: Props) {
	const offset = attribute.offset[direction]

	const icons = {
		top: sidesTop,
		bottom: sidesLeft,
		left: sidesBottom,
		right: sidesRight,
		all: sidesAll,
	}
	const label = {
		top: __('Top', 'maes-domain'),
		bottom: __('Bottom', 'maes-domain'),
		left: __('Left', 'maes-domain'),
		right: __('Right', 'maes-domain'),
		all: __('All Offsets', 'maes-domain'),
	}

	return (
		<Stack align='center' gap='sm'>
			<Icon icon={icons[direction]} />
			<UnitControl
				label={label[direction]}
				hideLabelFromVision
				value={offset}
				onChange={(value) =>
					setBackground(
						{
							...attribute,
							offset: {
								...attribute.offset,
								[direction]: value,
							},
						},
						index,
					)
				}
				className={
					attribute.fullWidth && (direction === 'left' || direction === 'right')
						? 'maes-disabled'
						: ''
				}
			/>
		</Stack>
	)
}

export default OffsetControl
