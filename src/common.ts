import {isPackageExists} from 'local-pkg';

import pkg from '../package.json';

export const VAR_IGNORE_PATTERN = '^_';

export const IS_TYPESCRIPT = isPackageExists('typescript');

export const IS_PRETTIER = isPackageExists('prettier');

export const NAMESPACE_PREFIX = pkg.name;
