import {copyFileSync} from 'node:fs'
import {copyAnimatedModels,copyFoundations} from 'toe-beans-ui/static'
import {library} from '../models/library.mjs'

const output='.model-demo'
copyFoundations(output, {brand:true})
copyAnimatedModels(output, Object.keys(library).filter(id=>id!=='me'))
copyFileSync('dist/models/catalog.json',output+'/catalog.json')
copyFileSync('examples/models.html',output+'/index.html')
console.log('Serve the .model-demo directory to inspect the collection.')
