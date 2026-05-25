package ma.facturation.model;

public enum Devise {
    MAD,
    EUR,
    USD;

    public static Devise fromString(String value) {
        if (value == null || value.isBlank()) {
            return MAD;
        }
        try {
            return Devise.valueOf(value.trim().toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new IllegalArgumentException("Devise non supportée : " + value);
        }
    }

    public static boolean isValid(String value) {
        if (value == null || value.isBlank()) {
            return true;
        }
        try {
            Devise.valueOf(value.trim().toUpperCase());
            return true;
        } catch (IllegalArgumentException e) {
            return false;
        }
    }

    public static Devise orDefault(Devise value) {
        return value != null ? value : MAD;
    }
}
