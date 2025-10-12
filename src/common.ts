import { isPackageExists } from 'local-pkg'

export const VAR_IGNORE_PATTERN = '^_'

export const IS_TYPESCRIPT = isPackageExists('typescript')
