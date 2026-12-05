# Dependency automation

LPN-SPEC-025 admits compatible registry patches across all active first-party
importers. Workspace links and repository-owned packages remain outside registry
preparation. Public peer contracts, frozen installation, audits and normal CI
remain independent gates. Historical Core-only fixtures retain their original
policy and complete negative regressions.

<!-- dependency-intake:framework-registry:start -->

Current registry dependency coordinates; qualification remains separate.

<!-- prettier-ignore -->
| Manifest | Dependency | Range | Locked version |
| --- | --- | --- | --- |
| `package.json` (devDependencies) | `@lapis-notes/api` | `0.2.4` | `0.2.4` |
| `package.json` (devDependencies) | `@lapis-notes/file-explorer` | `0.2.1` | `0.2.1` |
| `package.json` (devDependencies) | `@lapis-notes/markdown` | `0.2.1` | `0.2.1` |
| `package.json` (devDependencies) | `@lapis-notes/search` | `0.1.4` | `0.1.4` |
| `package.json` (devDependencies) | `@lapis-notes/ui` | `0.1.6` | `0.1.6` |
| `package.json` (devDependencies) | `@lapis-notes/workspace` | `0.3.2` | `0.3.2` |
| `package.json` (devDependencies) | `@lapismd/design-core` | `0.13.7` | `0.13.7` |
| `package.json` (devDependencies) | `@lapismd/mira` | `0.2.0` | `0.2.0` |
| `package.json` (devDependencies) | `@lapismd/spec-validator` | `^0.2.1` | `0.2.1` |
| `package.json` (devDependencies) | `@lapismd/storybook-addon-visual-delta` | `0.1.5` | `0.1.5` |
| `package.json` (peerDependencies) | `@lapis-notes/api` | `^0.2.4` | Peer support |
| `package.json` (peerDependencies) | `@lapis-notes/markdown` | `^0.2.1` | Peer support |
| `package.json` (peerDependencies) | `@lapis-notes/ui` | `^0.1.6` | Peer support |
| `package.json` (peerDependencies) | `@lapismd/design-core` | `^0.9.0 \|\| ^0.10.0 \|\| ^0.13.0` | Peer support |
| `packages/input/package.json` (peerDependencies) | `@lapismd/design-core` | `^0.6.0 \|\| ^0.10.0 \|\| ^0.13.0` | Peer support |

Manifest, peer and integrity facts SHA256: `9b955f00a647c9368686e1455939401b91169c8ffb5df2a7969a5f904a93a310`.

<!-- dependency-intake:framework-registry:end -->
