import z, { boolean, size } from 'zod'

// from wp components border
export const BorderSchema = z.union([
	z.object({
		color: z.union([z.string(), z.undefined()]),
		width: z.union([z.string(), z.undefined()]),
		style: z.union([z.string(), z.undefined()]),
	}),
	z.undefined(),
])

export const backgroundImageSchema = z.object({
	url: z.union([z.string(), z.undefined()]),
	size: z.union([z.string(), z.undefined()]),
	repeat: z.union([z.string(), z.undefined()]),
	attatchment: z.union([z.string(), z.undefined()]),
	position: z.union([z.string(), z.undefined()]),
})

export const cornerSchema = z.object({
	size: z.union([z.string(), z.undefined()]),
})

export const ContainerBackgroundSchema = z.object({
	background: z.object({
		cat: z.number(),
		color: z.union([z.string(), z.undefined()]),
		gradient: z.union([z.string(), z.undefined()]),
		image: z.union([backgroundImageSchema, z.undefined()]),
	}),
	border: z.object({
		multiple: z.boolean(),
		top: BorderSchema,
		bottom: BorderSchema,
		left: BorderSchema,
		right: BorderSchema,
		all: BorderSchema,
	}),
	corner: z.object({
		multiple: z.boolean(),
		topLeft: cornerSchema,
		topRight: cornerSchema,
		bottomLeft: cornerSchema,
		bottomRight: cornerSchema,
		all: cornerSchema,
	}),
	offset: z.object({
		multiple: z.boolean(),
		top: z.union([z.string(), z.undefined()]),
		bottom: z.union([z.string(), z.undefined()]),
		left: z.union([z.string(), z.undefined()]),
		right: z.union([z.string(), z.undefined()]),
		all: z.union([z.string(), z.undefined()]),
	}),
	fade: z.object({
		multiple: z.boolean(),
		top: z.union([z.number(), z.undefined()]),
		bottom: z.union([z.number(), z.undefined()]),
		left: z.union([z.number(), z.undefined()]),
		right: z.union([z.number(), z.undefined()]),
		all: z.union([z.number(), z.undefined()]),
	}),
	shadow: z.object({
		toggle: z.boolean(),
		horizontal: z.union([z.string(), z.undefined()]),
		vertical: z.union([z.string(), z.undefined()]),
		size: z.union([z.string(), z.undefined()]),
		color: z.union([z.string(), z.undefined()]),
	}),
	fullWidth: z.boolean(),
	rotation: z.number(),
	opacity: z.number(),
	id: z.number(),
})

export const ContainerAttributesSchema = z.object({
	backgrounds: z.array(ContainerBackgroundSchema),
	inColumn: z.object({
		isStackedOnMobile: z.boolean(),
		atBeg: z.boolean(),
		atEnd: z.boolean(),
	}),
	padding: z.object({
		vertical: z.union([z.string(), z.undefined()]),
		horizontal: z.union([z.string(), z.undefined()]),
	}),
	margin: z.union([z.string(), z.undefined()]),
})

export type ContainerBackground = z.infer<typeof ContainerBackgroundSchema>

export type ContainerAttributes = z.infer<typeof ContainerAttributesSchema>
