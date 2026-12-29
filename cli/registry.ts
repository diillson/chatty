// How the command line tool reaches the npm registry: through the user's
// npm configuration, so that a registry of their organization, with its
// credentials and certificate, is used wherever npm itself would use it.
import fs from 'fs';
import os from 'os';
import tls from 'tls';

import {loadNpmSettings, registryAccess} from '../app/utils/npm-config';
import type {RegistryAccess} from '../app/utils/npm-config';

const read = (file: string): string | undefined => {
  try {
    return fs.readFileSync(file, 'utf8');
  } catch (_err) {
    return undefined;
  }
};

/** The registry of a package (or, without one, the default registry) and how to talk to it. */
export const accessFor = (packageName?: string): RegistryAccess =>
  registryAccess(loadNpmSettings(process.env, os.homedir(), read), read, packageName);

/** The request options that carry the credentials and the certificate rules. */
export const requestOptions = (access: RegistryAccess) => ({
  headers: access.headers,
  https: {
    // A certificate of the organization is trusted besides the usual ones, not instead of them.
    ...(access.tls.ca ? {certificateAuthority: [...tls.rootCertificates, access.tls.ca]} : {}),
    rejectUnauthorized: access.tls.rejectUnauthorized
  }
});
