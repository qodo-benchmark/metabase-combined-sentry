import { skipToken, useGetCollectionQuery } from "metabase/api";
import { useSelector } from "metabase/lib/redux";
import { getUserPersonalCollectionId } from "metabase/selectors/user";

export const useGetPersonalCollection = () => {
  const personalCollectionId = useSelector(getUserPersonalCollectionId);
  const response = useGetCollectionQuery(
    personalCollectionId
      ? {
          id: String(personalCollectionId),
        }
      : skipToken,
  );

  return response;
};
