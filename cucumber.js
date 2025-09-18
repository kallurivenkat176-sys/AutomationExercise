export default {
  import: [
    'src/step_definitions/**/*.ts',
    'src/support/hook.ts',
    'utils/*.ts'
  ],
 requireModule: ['ts-node/register'],
  format: ['@cucumber/pretty-formatter',
          'json:reports/cucumber-report.json',
          'html:reports/cucumber-report.html',
          'summary'
  ],
  publishQuiet: true,
  paths : ['features/*.feature'],
  parallel : 4,
 retry : 1
};