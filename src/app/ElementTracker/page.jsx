import SuggestedMudrasElement from "../../components/ElementTracker/SuggestedMudrasElement";
import ElementTrackerHome from "../../components/ElementTracker/ElementTrackerHome";
import RecommendedSessions from "../../components/ElementTracker/RecommendedSessions";

export default function ElementTracker () {
    return(
        <main>
            <ElementTrackerHome/>
            <SuggestedMudrasElement/>
            <RecommendedSessions/>
        </main>
    )
}