import { expect, it } from "bun:test"
import { convertCircuitJsonToReadableNetlist } from "lib/convertCircuitJsonToReadableNetlist"
import { renderCircuit } from "tests/fixtures/render-circuit"

it("prefers crystal clock aliases over generic numbered pin labels", () => {
  const circuitJson = renderCircuit(
    <board width="10mm" height="10mm" routingDisabled>
      <chip
        name="U1"
        footprint="soic16"
        manufacturerPartNumber="CLOCKED_MCU"
        pinLabels={{
          pin14: ["pin14", "XTAL1"],
        }}
      />
      <capacitor capacitance="18pF" footprint="0402" name="C1" />

      <trace from=".U1 .pin14" to=".C1 > .pin1" />
    </board>,
  )

  const netlist = convertCircuitJsonToReadableNetlist(circuitJson)

  expect(netlist).toContain("NET: U1_XTAL1")
  expect(netlist).toContain("  - U1 pin14 (XTAL1)")
})
