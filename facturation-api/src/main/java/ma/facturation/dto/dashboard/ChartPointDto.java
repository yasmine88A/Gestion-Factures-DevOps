package ma.facturation.dto.dashboard;

import com.fasterxml.jackson.annotation.JsonProperty;

public class ChartPointDto {

    private String mois;
    private double montant;
    private long count;
    private String name;
    private long value;
    private String color;

    public static ChartPointDto monthAmount(String mois, double montant) {
        ChartPointDto dto = new ChartPointDto();
        dto.mois = mois;
        dto.montant = montant;
        return dto;
    }

    public static ChartPointDto monthCount(String mois, long count) {
        ChartPointDto dto = new ChartPointDto();
        dto.mois = mois;
        dto.count = count;
        return dto;
    }

    public static ChartPointDto status(String name, long value, String color) {
        ChartPointDto dto = new ChartPointDto();
        dto.name = name;
        dto.value = value;
        dto.color = color;
        return dto;
    }

    public String getMois() {
        return mois;
    }

    public double getMontant() {
        return montant;
    }

    public long getCount() {
        return count;
    }

    public String getName() {
        return name;
    }

    public long getValue() {
        return value;
    }

    public String getColor() {
        return color;
    }
}
