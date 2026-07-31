import {
  getArticlesByCategory,
  getArticlesByLocation,
  getFeaturedArticles,
  getLatestArticles,
} from "@/lib/articles";
import type { Article } from "@/types/article";
import OpeningSplash from "@/components/OpeningSplash";
import CommonwealthStatement from "@/components/CommonwealthStatement";
import FrontStretch from "@/components/FrontStretch";
import AcrossCommonwealth from "@/components/AcrossCommonwealth";
import BluegrassSection from "@/components/BluegrassSection";
import PoliticsSection from "@/components/PoliticsSection";
import MainStreet from "@/components/MainStreet";
import BourbonAndTable from "@/components/BourbonAndTable";
import WellKept from "@/components/WellKept";
import RunOfState from "@/components/RunOfState";
import KentuckyAfterHours from "@/components/KentuckyAfterHours";
import LongRead from "@/components/LongRead";
import StandardArchive from "@/components/StandardArchive";
import Newsletter from "@/components/Newsletter";

function take(articles: Article[], count: number, offset = 0): Article[] {
  return articles.slice(offset, offset + count);
}

export default function HomePage() {
  const featured = getFeaturedArticles();
  const latest = getLatestArticles();
  const usedSlugs = new Set<string>();

  function claim(article?: Article | null) {
    if (article) usedSlugs.add(article.slug);
    return article ?? undefined;
  }

  const topStory = claim(featured[0] ?? latest[0]);

  const remainingForStretch = latest.filter((article) => !usedSlugs.has(article.slug));
  const stretchLead = claim(remainingForStretch[0]);
  const stretchSupporting = take(
    latest.filter((article) => !usedSlugs.has(article.slug)),
    3
  );
  stretchSupporting.forEach((article) => usedSlugs.add(article.slug));
  const developing = claim(latest.filter((article) => !usedSlugs.has(article.slug))[0]);

  const kentuckyArticles = getArticlesByCategory("kentucky");
  const commonwealthFeature = claim(kentuckyArticles[0]);
  const commonwealthReports = take(kentuckyArticles, 5, 1);

  const bluegrassPool = getArticlesByLocation("bluegrass-region");
  const bluegrassFeature = bluegrassPool[0];
  const bluegrassSupporting = take(bluegrassPool, 2, 1);

  const politicsArticles = getArticlesByCategory("politics");
  const politicsLead = politicsArticles[0];
  const politicsSupporting = take(politicsArticles, 3, 1);

  const businessArticles = getArticlesByCategory("business");
  const technologyArticles = getArticlesByCategory("technology");
  const mainStreetProfile = businessArticles[0];
  const mainStreetSupporting = [...take(businessArticles, 2, 1), ...take(technologyArticles, 2)];
  const mainStreetSpotlight = businessArticles[3] ?? technologyArticles[2];

  const foodCultureArticles = getArticlesByCategory("food-culture");
  const travelArticles = getArticlesByCategory("travel");
  const bourbonFeature = foodCultureArticles[0];
  const bourbonGuide = travelArticles[0];
  const bourbonProducer = foodCultureArticles[1];
  const bourbonCompact = [...take(foodCultureArticles, 1, 2), ...take(travelArticles, 1, 1)];

  const beautyArticles = getArticlesByCategory("beauty-wellness");
  const wellKeptFeature = beautyArticles[0];
  const wellKeptSupporting = take(beautyArticles, 4, 1);

  const sportsArticles = getArticlesByCategory("sports");
  const sportsFeature = sportsArticles[0];
  const sportsSupporting = take(sportsArticles, 3, 1);

  const cultureArticles = getArticlesByCategory("culture");
  const afterHoursFeature = cultureArticles[0];
  const afterHoursLandscape = take(cultureArticles, 2, 1);

  const opinionArticles = getArticlesByCategory("opinion");
  const longReadLead = opinionArticles[0];
  const longReadSupporting = take(opinionArticles, 3, 1);

  const archiveRecent = take(latest, 8);

  return (
    <>
      <OpeningSplash topStory={topStory} />
      <CommonwealthStatement />

      {stretchLead && stretchSupporting.length > 0 ? (
        <FrontStretch lead={stretchLead} supporting={stretchSupporting} developing={developing} />
      ) : null}

      {commonwealthFeature && commonwealthReports.length > 0 ? (
        <AcrossCommonwealth feature={commonwealthFeature} reports={commonwealthReports} />
      ) : null}

      {bluegrassFeature && bluegrassSupporting.length > 0 ? (
        <BluegrassSection feature={bluegrassFeature} supporting={bluegrassSupporting} />
      ) : null}

      {politicsLead && politicsSupporting.length > 0 ? (
        <PoliticsSection
          lead={politicsLead}
          supporting={politicsSupporting}
          briefTitle="Redistricting review moves to committee"
          briefBody="Lawmakers in Frankfort are expected to take up a fresh round of hearings this fall, with rural and urban caucuses staking out early positions."
        />
      ) : null}

      {mainStreetProfile && mainStreetSupporting.length > 0 ? (
        <MainStreet profile={mainStreetProfile} supporting={mainStreetSupporting} spotlight={mainStreetSpotlight} />
      ) : null}

      {bourbonFeature ? (
        <BourbonAndTable
          feature={bourbonFeature}
          guide={bourbonGuide}
          producer={bourbonProducer}
          compact={bourbonCompact}
        />
      ) : null}

      {wellKeptFeature && wellKeptSupporting.length > 0 ? (
        <WellKept feature={wellKeptFeature} supporting={wellKeptSupporting} />
      ) : null}

      {sportsFeature && sportsSupporting.length > 0 ? <RunOfState feature={sportsFeature} supporting={sportsSupporting} /> : null}

      {afterHoursFeature && afterHoursLandscape.length > 0 ? (
        <KentuckyAfterHours feature={afterHoursFeature} landscape={afterHoursLandscape} />
      ) : null}

      {longReadLead && longReadSupporting.length > 0 ? (
        <LongRead lead={longReadLead} supporting={longReadSupporting} />
      ) : null}

      <StandardArchive recent={archiveRecent} />

      <Newsletter />
    </>
  );
}
