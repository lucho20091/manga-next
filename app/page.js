import Image from "next/image";
import Link from "next/link";
async function fetchData() {
  try {
    const res = await fetch(
      "https://api.mangadex.org/manga?includes[]=cover_art",
      {
        cache: "no-store",
        headers: {
          "Content-Type": "application/json",
        },
        next: {
          revalidate: 3600, // Revalidate every hour
        },
      }
    );

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    const jsonData = await res.json();

    if (!jsonData.data) {
      throw new Error("Data format is incorrect");
    }

    return {
      data: jsonData.data,
      error: null,
    };
  } catch (error) {
    console.error("Error fetching manga:", error.message);
    return {
      data: [],
      error: error.message,
    };
  }
}

export default async function Home() {
  const { data, error } = await fetchData();

  if (error) {
    return (
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="bg-red-50 border-l-4 border-red-400 p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg
                  className="h-5 w-5 text-red-400"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">
                  Error loading manga
                </h3>
                <div className="mt-2 text-sm text-red-700">
                  <p>{error}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  }
  return (
    <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <div className="px-4 py-6 sm:px-0">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          Latest Manga Updates
        </h1>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {data &&
            data.map((manga) => {
              console.log({
                manga: manga,
                cover_art: manga.relationships.find(
                  (rel) => rel.type === "cover_art"
                ),
              });
              return (
                <Link
                  href={`/manga/${manga.id}`}
                  key={manga.id}
                  className="manga-card"
                >
                  <div className="bg-white rounded-lg shadow-md overflow-hidden">
                    <div className="overflow-hidden">
                      <div className="w-full h-64 bg-gray-200 relative">
                        {manga.relationships.find(
                          (rel) => rel.type === "cover_art"
                        )?.attributes?.fileName && (
                          <Image
                            src={`https://uploads.mangadex.org/covers/${
                              manga.id
                            }/${
                              manga.relationships.find(
                                (rel) => rel.type === "cover_art"
                              ).attributes.fileName
                            }`}
                            alt={
                              manga.attributes.title.en ||
                              Object.values(manga.attributes.title)[0]
                            }
                            fill
                            className="object-cover transition-transform duration-300"
                          />
                        )}
                      </div>
                    </div>
                    <div className="p-3">
                      <h3 className="manga-title text-lg font-semibold text-gray-800 transition-colors duration-300 line-clamp-1">
                        {manga.attributes.title.en ||
                          Object.values(manga.attributes.title)[0]}
                      </h3>
                      <div className="flex flex-wrap gap-1 mt-2">
                        <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded">
                          {manga.attributes.status.charAt(0).toUpperCase() +
                            manga.attributes.status.slice(1)}
                        </span>
                        {manga.attributes.publicationDemographic && (
                          <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded">
                            {manga.attributes.publicationDemographic.toUpperCase()}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
        </div>
      </div>
    </main>
  );
}
