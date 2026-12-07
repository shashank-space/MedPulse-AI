
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  MapPin,
  Navigation,
  Phone,
  Clock,
  Store,
  SlidersHorizontal,
  X,
  AlertCircle,
  ExternalLink,
  LocateFixed,
  RefreshCw,
  Globe,
} from "lucide-react";
import authService from "../../services/authService";

const API_KEY = import.meta.env.VITE_GEOAPIFY_API_KEY;
const SEARCH_RADIUS = 10000;

const fetchWithTimeout = async (url, timeout = 15000) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(
        data.message ||
          data.error ||
          `API request failed (${response.status})`
      );
    }

    return data;
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error("The pharmacy search timed out. Please try again.");
    }

    throw error;
  } finally {
    clearTimeout(timer);
  }
};

const getCoordinatesFromAddress = async (location) => {
  const query = [
    location.city,
    location.state,
    location.country || "India",
  ]
    .filter(Boolean)
    .join(", ");

  if (!query) {
    throw new Error("Your registered city and state are missing.");
  }

  const params = new URLSearchParams({
    text: query,
    format: "json",
    limit: "1",
    apiKey: API_KEY,
  });

  const data = await fetchWithTimeout(
    `https://api.geoapify.com/v1/geocode/search?${params}`
  );

  if (!data.results || data.results.length === 0) {
    throw new Error(
      `Could not find your registered location: ${query}. Please check your profile.`
    );
  }

  return {
    latitude: Number(data.results[0].lat),
    longitude: Number(data.results[0].lon),
  };
};

const fetchPharmacies = async (latitude, longitude) => {
  const params = new URLSearchParams({
    categories:
      "healthcare.pharmacy,commercial.health_and_beauty.pharmacy",
    filter: `circle:${longitude},${latitude},${SEARCH_RADIUS}`,
    bias: `proximity:${longitude},${latitude}`,
    limit: "100",
    lang: "en",
    apiKey: API_KEY,
  });

  const data = await fetchWithTimeout(
    `https://api.geoapify.com/v2/places?${params}`
  );

  return (data.features || [])
    .map((feature) => {
      const properties = feature.properties || {};
      const coordinates = feature.geometry?.coordinates || [];

      const pharmacyLongitude = Number(coordinates[0]);
      const pharmacyLatitude = Number(coordinates[1]);

      if (
        !Number.isFinite(pharmacyLatitude) ||
        !Number.isFinite(pharmacyLongitude)
      ) {
        return null;
      }

      const raw = properties.datasource?.raw || {};
      const contact = properties.contact || {};

      return {
        id: properties.place_id || `${pharmacyLatitude}-${pharmacyLongitude}`,
        name:
          properties.name ||
          raw.name ||
          raw.brand ||
          "Pharmacy",

        address:
          properties.formatted ||
          properties.address_line1 ||
          "Address not available",

        latitude: pharmacyLatitude,
        longitude: pharmacyLongitude,

        distance:
          typeof properties.distance === "number"
            ? properties.distance / 1000
            : null,

        phone:
          properties.phone ||
          contact.phone ||
          raw.phone ||
          raw["contact:phone"] ||
          "",

        hours:
          properties.opening_hours ||
          raw.opening_hours ||
          "",

        website:
          properties.website ||
          contact.website ||
          raw.website ||
          "",

        placeId: properties.place_id || "",
      };
    })
    .filter(Boolean);
};

const getDistance = (lat1, lon1, lat2, lon2) => {
  const toRadians = (value) => (value * Math.PI) / 180;
  const earthRadius = 6371;

  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) ** 2;

  return (
    earthRadius *
    2 *
    Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  );
};

function NearbyPharmacies() {
  const [session] = useState(() => authService.getSession());

  const user = session?.user;
  const registeredLocation = user?.location || {};

  const locationKey = [
    registeredLocation.city,
    registeredLocation.state,
    registeredLocation.country,
    registeredLocation.latitude,
    registeredLocation.longitude,
  ].join("|");

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("distance");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedPharmacy, setSelectedPharmacy] = useState(null);

  const [pharmacies, setPharmacies] = useState([]);
  const [resolvedLocation, setResolvedLocation] = useState(null);

  const [loading, setLoading] = useState(true);
  const [locationLoading, setLocationLoading] = useState(false);

  const [error, setError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  const [coordinateOverride, setCoordinateOverride] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let cancelled = false;

    const loadPharmacies = async () => {
      setLoading(true);
      setError("");
      setStatusMessage("");
      setPharmacies([]);
      setResolvedLocation(null);

      try {
        if (!API_KEY) {
          throw new Error(
            "Geoapify API key is missing. Add VITE_GEOAPIFY_API_KEY to your .env file and restart the Vite server."
          );
        }

        if (!user) {
          throw new Error("Your session was not found. Please log in again.");
        }

        if (!registeredLocation.city || !registeredLocation.state) {
          throw new Error(
            "Your registered city or state is missing. Please update your profile location."
          );
        }

        let coordinates;

        if (
          coordinateOverride &&
          Number.isFinite(coordinateOverride.latitude) &&
          Number.isFinite(coordinateOverride.longitude)
        ) {
          coordinates = coordinateOverride;
        } else if (
          typeof registeredLocation.latitude === "number" &&
          typeof registeredLocation.longitude === "number"
        ) {
          coordinates = {
            latitude: registeredLocation.latitude,
            longitude: registeredLocation.longitude,
          };
        } else {
          setStatusMessage("Finding your registered city on the map...");

          coordinates = await getCoordinatesFromAddress(
            registeredLocation
          );
        }

        if (cancelled) return;

        setResolvedLocation(coordinates);
        setStatusMessage("Searching Geoapify for nearby pharmacies...");

        const results = await fetchPharmacies(
          coordinates.latitude,
          coordinates.longitude
        );

        if (cancelled) return;

        const resultsWithDistance = results
          .map((pharmacy) => ({
            ...pharmacy,
            distance:
              pharmacy.distance ??
              getDistance(
                coordinates.latitude,
                coordinates.longitude,
                pharmacy.latitude,
                pharmacy.longitude
              ),
          }))
          .sort((a, b) => a.distance - b.distance);

        setPharmacies(resultsWithDistance);

        if (resultsWithDistance.length === 0) {
          setStatusMessage(
            `No pharmacies were returned within 10 km of ${registeredLocation.city}.`
          );
        } else {
          setStatusMessage(
            `Found ${resultsWithDistance.length} mapped pharmacies near ${registeredLocation.city}.`
          );
        }
      } catch (err) {
        console.error("Geoapify pharmacy search:", err);

        if (!cancelled) {
          setError(
            err.message || "Unable to load nearby pharmacies."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadPharmacies();

    return () => {
      cancelled = true;
    };
  }, [locationKey, coordinateOverride, retryCount]);

  const filteredPharmacies = useMemo(() => {
    const query = search.trim().toLowerCase();

    const results = pharmacies.filter((pharmacy) => {
      return (
        pharmacy.name.toLowerCase().includes(query) ||
        pharmacy.address.toLowerCase().includes(query)
      );
    });

    return [...results].sort((a, b) => {
      if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      }

      return a.distance - b.distance;
    });
  }, [pharmacies, search, sortBy]);

  const resetFilters = () => {
    setSearch("");
    setSortBy("distance");
  };

  const retrySearch = () => {
    setCoordinateOverride(null);
    setRetryCount((previous) => previous + 1);
  };

  const getDirectionsUrl = (pharmacy) =>
    `https://www.google.com/maps/dir/?api=1&destination=${pharmacy.latitude},${pharmacy.longitude}`;

  const useCurrentLocation = () => {
    setError("");

    if (!navigator.geolocation) {
      setError("Your browser does not support location detection.");
      return;
    }

    setLocationLoading(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoordinateOverride({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });

        setLocationLoading(false);
      },
      (geoError) => {
        if (geoError.code === 1) {
          setError(
            "Location permission denied. Allow location access in your browser and try again."
          );
        } else if (geoError.code === 3) {
          setError("Location request timed out. Please try again.");
        } else {
          setError("Unable to detect your current location.");
        }

        setLocationLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 60000,
      }
    );
  };

  return (
    <div className="space-y-7 pb-8">
      {/* Header */}
      <div>
        <div className="mb-2 flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400">
          <MapPin size={17} />
          Pharmacy Locator
        </div>

        <h1 className="text-2xl font-bold text-slate-800 dark:text-white md:text-3xl">
          Nearby Pharmacies
        </h1>

        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 md:text-base">
          Find pharmacies around your registered location.
        </p>
      </div>

      {/* Location */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-blue-200 bg-blue-50 p-4 dark:border-blue-500/20 dark:bg-blue-500/10 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <MapPin
            size={22}
            className="mt-0.5 shrink-0 text-blue-600 dark:text-blue-400"
          />

          <div>
            <p className="text-sm font-semibold text-blue-800 dark:text-blue-300">
              Your Search Location
            </p>

            <p className="mt-1 text-sm text-blue-700 dark:text-blue-200">
              {registeredLocation.city || "City not available"}
              {registeredLocation.state
                ? `, ${registeredLocation.state}`
                : ""}
              {registeredLocation.country
                ? `, ${registeredLocation.country}`
                : ""}
            </p>

            {resolvedLocation && (
              <p className="mt-1 text-xs text-blue-600 dark:text-blue-300">
                Coordinates: {resolvedLocation.latitude.toFixed(4)},{" "}
                {resolvedLocation.longitude.toFixed(4)}
              </p>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={useCurrentLocation}
          disabled={locationLoading || loading}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-blue-300 px-4 py-2.5 text-sm font-semibold text-blue-700 hover:bg-blue-100 disabled:opacity-50 dark:border-blue-400/30 dark:text-blue-300 dark:hover:bg-blue-500/10"
        >
          <LocateFixed size={17} />
          {locationLoading ? "Detecting..." : "Use Current Location"}
        </button>
      </div>

      {/* Data notice */}
      <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-500/20 dark:bg-amber-500/10">
        <AlertCircle
          size={20}
          className="mt-0.5 shrink-0 text-amber-600 dark:text-amber-400"
        />

        <div>
          <h2 className="text-sm font-semibold text-amber-800 dark:text-amber-300">
            Pharmacy Listing Information
          </h2>

          <p className="mt-1 text-sm leading-6 text-amber-700 dark:text-amber-200/80">
            Pharmacy locations are retrieved from Geoapify map data.
            Distances are approximate. Phone numbers and opening hours
            may be missing or outdated. Medicine stock is not provided
            by this search.
          </p>
        </div>
      </div>

      {/* Status */}
      {statusMessage && (
        <div className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
          <Globe size={17} className="mt-0.5 shrink-0 text-blue-500" />
          {statusMessage}
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <AlertCircle size={19} className="mt-0.5 shrink-0" />

            <div>
              <p className="font-semibold">
                Unable to load nearby pharmacies
              </p>
              <p className="mt-1">{error}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={retrySearch}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 font-semibold text-white hover:bg-red-700"
          >
            <RefreshCw size={15} />
            Retry
          </button>
        </div>
      )}

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Mapped Pharmacies
            </p>
            <Store size={21} className="text-blue-500" />
          </div>

          <h3 className="mt-3 text-2xl font-bold text-slate-800 dark:text-white">
            {loading ? "..." : pharmacies.length}
          </h3>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Search Radius
            </p>
            <Navigation size={21} className="text-green-500" />
          </div>

          <h3 className="mt-3 text-2xl font-bold text-slate-800 dark:text-white">
            10 km
          </h3>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Search Results
            </p>
            <Search size={21} className="text-purple-500" />
          </div>

          <h3 className="mt-3 text-2xl font-bold text-slate-800 dark:text-white">
            {loading ? "..." : filteredPharmacies.length}
          </h3>
        </div>
      </div>

      {/* Search and filters */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800 md:p-5">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={19}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search pharmacy or address..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-slate-600 dark:bg-slate-900 dark:text-white dark:focus:ring-blue-500/20"
            />
          </div>

          <button
            type="button"
            onClick={() => setShowFilters((previous) => !previous)}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            <SlidersHorizontal size={18} />
            {showFilters ? "Hide Filters" : "Filters"}
          </button>
        </div>

        {showFilters && (
          <div className="mt-5 border-t border-slate-100 pt-5 dark:border-slate-700">
            <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Sort By
            </label>

            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-700 outline-none focus:border-blue-500 dark:border-slate-600 dark:bg-slate-900 dark:text-white sm:max-w-xs"
            >
              <option value="distance">Nearest First</option>
              <option value="name">Name A–Z</option>
            </select>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 block text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>

      {/* Results */}
      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-slate-800 dark:text-white">
            Pharmacy Results
          </h2>

          <span className="text-sm text-slate-500 dark:text-slate-400">
            {loading
              ? "Searching..."
              : `${filteredPharmacies.length} pharmacies found`}
          </span>
        </div>

        {loading ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-5 py-16 text-center dark:border-slate-700 dark:bg-slate-800">
            <RefreshCw
              size={32}
              className="mx-auto animate-spin text-blue-500"
            />

            <h3 className="mt-4 font-semibold text-slate-800 dark:text-white">
              Finding pharmacies near you
            </h3>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Please wait while Geoapify searches map listings.
            </p>
          </div>
        ) : filteredPharmacies.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {filteredPharmacies.map((pharmacy) => (
              <div
                key={pharmacy.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:shadow-lg dark:border-slate-700 dark:bg-slate-800"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                    <Store size={24} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-slate-800 dark:text-white">
                      {pharmacy.name}
                    </h3>

                    <div className="mt-2 flex items-start gap-2 text-sm text-slate-500 dark:text-slate-400">
                      <MapPin size={16} className="mt-0.5 shrink-0" />
                      <span>{pharmacy.address}</span>
                    </div>

                    <div className="mt-3 flex items-center gap-2 text-sm font-medium text-green-600 dark:text-green-400">
                      <Navigation size={16} />
                      {pharmacy.distance.toFixed(2)} km away
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {pharmacy.phone && (
                    <a
                      href={`tel:${pharmacy.phone}`}
                      className="inline-flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300"
                    >
                      <Phone size={14} />
                      Call
                    </a>
                  )}

                  {pharmacy.hours && (
                    <span className="inline-flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600 dark:bg-slate-900 dark:text-slate-300">
                      <Clock size={14} />
                      Hours listed
                    </span>
                  )}
                </div>

                <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 dark:border-slate-700 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => setSelectedPharmacy(pharmacy)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-blue-200 px-4 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-50 dark:border-blue-500/30 dark:text-blue-400 dark:hover:bg-blue-500/10"
                  >
                    View Details
                  </button>

                  <a
                    href={getDirectionsUrl(pharmacy)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    <Navigation size={16} />
                    Directions
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          !error && (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-14 text-center dark:border-slate-600 dark:bg-slate-800">
              <Store size={36} className="mx-auto text-slate-400" />

              <h3 className="mt-4 font-semibold text-slate-800 dark:text-white">
                No pharmacies found
              </h3>

              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                No pharmacies were returned for this area. Try your current
                GPS location or check again later.
              </p>

              <button
                type="button"
                onClick={retrySearch}
                className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Search Again
              </button>
            </div>
          )
        )}
      </div>

      {/* Details modal */}
      {selectedPharmacy && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => setSelectedPharmacy(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="pharmacy-details-title"
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-800"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                  <Store size={23} />
                </div>

                <h2
                  id="pharmacy-details-title"
                  className="mt-4 text-xl font-bold text-slate-800 dark:text-white"
                >
                  {selectedPharmacy.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedPharmacy(null)}
                aria-label="Close details"
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700"
              >
                <X size={21} />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm text-slate-600 dark:text-slate-300">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="shrink-0 text-blue-500" />
                <span>{selectedPharmacy.address}</span>
              </div>

              <div className="flex items-center gap-3">
                <Navigation size={18} className="text-blue-500" />
                <span>
                  {selectedPharmacy.distance.toFixed(2)} km away
                </span>
              </div>

              {selectedPharmacy.phone && (
                <div className="flex items-center gap-3">
                  <Phone size={18} className="text-blue-500" />
                  <a
                    href={`tel:${selectedPharmacy.phone}`}
                    className="text-blue-600 hover:underline dark:text-blue-400"
                  >
                    {selectedPharmacy.phone}
                  </a>
                </div>
              )}

              {selectedPharmacy.hours && (
                <div className="flex items-center gap-3">
                  <Clock size={18} className="text-blue-500" />
                  <span>{selectedPharmacy.hours}</span>
                </div>
              )}

              {selectedPharmacy.website && (
                <div className="flex items-center gap-3">
                  <ExternalLink size={18} className="text-blue-500" />
                  <a
                    href={selectedPharmacy.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-all text-blue-600 hover:underline dark:text-blue-400"
                  >
                    Visit website
                  </a>
                </div>
              )}
            </div>

            <div className="mt-5 rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-800 dark:bg-amber-500/10 dark:text-amber-200">
              This listing comes from Geoapify map data. Please verify
              contact information, operating hours and medicine availability
              before visiting.
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={getDirectionsUrl(selectedPharmacy)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700"
              >
                <Navigation size={17} />
                Get Directions
              </a>

              <button
                type="button"
                onClick={() => setSelectedPharmacy(null)}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default NearbyPharmacies;
