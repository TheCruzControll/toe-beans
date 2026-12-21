/** Run at build time. Add {brand:true} for the paw mark and favicons. */
export declare function copyFoundations(directory: string, options?: {brand?: boolean}): string[]

export type TileId = 'loBust' | 'loCats' | 'contact' | 'lift' | 'github' | 'postman' | 'meta' | 'blend' | 'sfsu' | 'boris'
export type ModelId = TileId | 'me'
/** Copy the selected static GLBs and PNGs. */
export declare function copyModels(directory: string, ids: readonly ModelId[]): string[]
/** Copy the selected posters and a self-contained toe-beans-models.mjs. */
export declare function copyAnimatedModels(directory: string, ids: readonly TileId[]): string[]
/** Reproduce the portfolio's scripts and posters at their original URLs. */
export declare function copyPortfolioModels(directory: string): string[]
