import { Fieldset, Stack } from '@wordpress/ui'
import { Button } from '@wordpress/components'
import { link, linkOff } from '@wordpress/icons'

interface Props {
	legend: React.ReactNode
	setMultiple: () => void
	isMultiple: boolean
	single: React.ReactNode
	multiple: React.ReactNode
}

function MultipleChoiceSetting({
	legend,
	setMultiple,
	isMultiple,
	single,
	multiple,
}: Props) {
	return (
		<Fieldset.Root>
			<Stack align='center' justify='space-between'>
				<Fieldset.Legend>{legend}</Fieldset.Legend>
				<Button
					__next40pxDefaultSize
					icon={isMultiple ? linkOff : link}
					onClick={() => setMultiple()}
				/>
			</Stack>
			{isMultiple && multiple}
			{!isMultiple && single}
		</Fieldset.Root>
	)
}

export default MultipleChoiceSetting
