import { useMemo } from "react";
import * as THREE from "three";
import logoData from "./logoOutline.json";
import { finishes, useParts } from "@/components/kit/codeModel";

type SiriusLogoModelProps = {
  color?: string;
};

type OutlineData = {
  shapes: {
    outer: number[][];
    holes?: number[][][];
  }[];
};

export default function SiriusLogoModel({ color = "#0099FF" }: SiriusLogoModelProps) {
  const f = useParts(() => finishes(color), [color]);

  const geometries = useMemo(() => {
    const data = logoData as unknown as OutlineData;
    const depth = 0.22;
    const bevel = 0.03;

    return data.shapes.map((sData) => {
      const shape = new THREE.Shape();
      sData.outer.forEach(([x, y], idx) => {
        if (idx === 0) shape.moveTo(x, y);
        else shape.lineTo(x, y);
      });

      if (sData.holes && sData.holes.length > 0) {
        sData.holes.forEach((hPts) => {
          const holePath = new THREE.Path();
          hPts.forEach(([hx, hy], hIdx) => {
            if (hIdx === 0) holePath.moveTo(hx, hy);
            else holePath.lineTo(hx, hy);
          });
          shape.holes.push(holePath);
        });
      }

      const geom = new THREE.ExtrudeGeometry(shape, {
        depth,
        bevelEnabled: true,
        bevelThickness: bevel,
        bevelSize: bevel,
        bevelSegments: 4,
        curveSegments: 32,
      });

      geom.translate(0, 0, -depth / 2);
      geom.computeVertexNormals();

      return geom;
    });
  }, []);

  return (
    <group name="sirius-logo">
      <group name="part-body">
        {geometries.map((geom, idx) => (
          <mesh key={idx} name={`logo-part-${idx}`} geometry={geom} material={f.paint} castShadow receiveShadow />
        ))}
      </group>
    </group>
  );
}
