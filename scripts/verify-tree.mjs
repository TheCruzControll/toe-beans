import {execFileSync} from 'node:child_process'
const files=execFileSync('git',['ls-files','--others','--exclude-standard','--','dist','ui/icons.json'],{encoding:'utf8'}).trim()
if (files) throw new Error('Commit the new outputs with their source changes.\n'+files)
