import { config } from '@n8n/node-cli/eslint';

export default [
	...config,
	{
		// overrides replace the oxc build vite-plus pins, which needs BMI2 (oxc-project/oxc#30164); remove both together.
		files: ['package.json'],
		rules: { '@n8n/community-nodes/no-overrides-field': 'off' },
	},
];
