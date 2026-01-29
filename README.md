# jagua-rs - Santa 2025 Edition

Modified version of [jagua-rs](https://github.com/JeroenGar/jagua-rs) with square optimization support for 2D polygon packing.

## Key Modifications

### Square Optimization Support
- **Variable Height Strip**: Modified Strip structure to support variable height (not just fixed height)
- **Dynamic Dimensions**: Added methods to change both width and height simultaneously
- **Square Metrics**: Added strip_max_dimension() to track max(width, height)

### Warm Start Support
- **Height Import**: Fixed import_solution() to properly load strip height from saved solutions
- **Dimension Changes**: Added change_strip_height() and change_strip_dimensions() methods

## Changes from Original

### Modified Files
- `jagua-rs/src/probs/spp/entities/strip.rs`
  - Changed fixed_height to variable height
  - Added set_height(), set_dimensions(), max_dimension() methods

- `jagua-rs/src/probs/spp/entities/problem.rs`
  - Added change_strip_height(), change_strip_dimensions() methods
  - Added strip_height(), strip_max_dimension() accessors

- `jagua-rs/src/probs/spp/entities/solution.rs`
  - Added strip_height(), strip_max_dimension() methods

- `jagua-rs/src/probs/spp/io/import.rs`
  - Fixed import_solution() to load strip height
  - Changed variable name from fixed_height to height

- `jagua-rs/src/probs/spp/io/export.rs`
  - Added strip_height to solution export

- `jagua-rs/src/probs/spp/io/ext_repr.rs`
  - Added strip_height field to ExtSPSolution

## Building

```bash
cd jagua-rs
cargo build --release --features spp
```

## Usage

This library is designed to be used as a dependency for polygon packing optimizers.

## License

Same as original jagua-rs.
