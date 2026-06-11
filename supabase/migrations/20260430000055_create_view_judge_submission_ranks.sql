CREATE VIEW judge_submission_ranks AS
SELECT 
    submission_id,
    judge_id,
    SUM(score * (weight / 100)) AS avg_judge, 
    RANK() OVER(PARTITION BY judge_id ORDER BY SUM(score * (weight / 100)) DESC) AS judge_rank
FROM evaluations e
JOIN evaluation_criteria ec ON e.criteria_id = ec.criteria_id
GROUP BY submission_id, judge_id;