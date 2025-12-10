import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: '40ugi37n',
    dataset: 'production'
  },
  deployment: {
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/cli#auto-updates
     */
    autoUpdates: true,
  }
})
