import { LinkBase } from "./dtypes/link";

export const filterCourseLinks = (link: LinkBase) => {
    const courseRegex = /^https?:\/\/open\.etu\.ru\/courses\/course-v1:.*\/course\/$/;
    if(link.href.match(courseRegex)) return true;
    return false; 
}

export const filterPhysicsLink = (link: LinkBase) => {
    const physicsRegex = /^https?:\/\/open\.etu\.ru\/courses\/course-v1:kafedra-fiziki.*\/course\/$/;
    if(link.href.match(physicsRegex)) return true;
    return false;
}

export const filterPhysicsCourseLink = (link: LinkBase) => {
    const physicsRegex = /^https?:\/\/open\.etu\.ru\/courses\/course-v1:kafedra-fiziki.*\/courseware\/.*/;
    if(link.href.match(physicsRegex)) return true;
    return false;
}

export const filterPhysicsRelatedTopics = (topic: string) => {
    const topicRegex = /^\s*Тема \d+/;
    const practiceRegex = /^\s*Практическое занятие №\d+/;
    return topicRegex.test(topic) || practiceRegex.test(topic);
}