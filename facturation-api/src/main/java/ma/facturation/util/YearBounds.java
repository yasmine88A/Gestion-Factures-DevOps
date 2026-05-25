package ma.facturation.util;

import java.time.LocalDate;
import java.time.ZoneId;

public final class YearBounds {

    private YearBounds() {
    }

    public record Bounds(long fromMs, long toMs) {
    }

    public static Bounds of(int year, ZoneId zone) {
        LocalDate start = LocalDate.of(year, 1, 1);
        LocalDate end = LocalDate.of(year, 12, 31);
        long fromMs = start.atStartOfDay(zone).toInstant().toEpochMilli();
        long toMs = end.plusDays(1).atStartOfDay(zone).toInstant().toEpochMilli() - 1;
        return new Bounds(fromMs, toMs);
    }
}
