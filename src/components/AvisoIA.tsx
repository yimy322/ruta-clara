import { Sparkles } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";

import { useReporte } from "@/context/ReporteContext";
import { useEstilos, useTema } from "@/context/TemaContext";
import { borderWidths, sizes, spacing, type Tema } from "@/theme";

// Aviso en los pasos del reporte cuando el borrador lo armó la IA (hallazgo 4,
// 8.2b; supuesto, sin frame). Solo dentro del modal de reporte (ReporteProvider).
export function AvisoIA() {
  const { colors, typography } = useTema();
  const styles = useEstilos(crearEstilos);
  const { borrador } = useReporte();

  if (!borrador.deIA) {
    return null;
  }

  return (
    <View style={styles.base} accessible>
      <Sparkles color={colors.ink} size={sizes.iconGlyph} />
      <Text style={[typography.caption, styles.ink, styles.texto]}>
        La IA llenó estas opciones. Revísalas antes de enviar.
      </Text>
    </View>
  );
}

const crearEstilos = ({ colors }: Tema) =>
  StyleSheet.create({
    base: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.sm,
      padding: spacing.sm,
      borderRadius: sizes.optionRadius,
      borderWidth: borderWidths.regular,
      borderColor: colors.line,
      backgroundColor: colors.canvas,
    },
    texto: {
      flex: 1,
    },
    ink: {
      color: colors.ink,
    },
  });
